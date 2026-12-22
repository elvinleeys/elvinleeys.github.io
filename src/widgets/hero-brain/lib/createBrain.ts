import * as T from "three";

type Vec4 = [number, number, number, number];

const THEMES = {
  dark: {
    colA: "#FF9B54",
    colB: "#C77DFF",
    colC: "#4FA8FF",
    shell: 0.4,
    fiber: 0.32,
    dot: "#FFE3A1",
    node: "#9FE8FF",
    net: 0.14,
    pulse: "#FFFFFF",
  },
  light: {
    colA: "#E2572B",
    colB: "#9B3FD0",
    colC: "#1E4FD8",
    shell: 0.5,
    fiber: 0.5,
    dot: "#2A1B5E",
    node: "#1E4FD8",
    net: 0.16,
    pulse: "#E2572B",
  },
};

const clamp = (v: number) => Math.max(-1.2, Math.min(1.2, v));

/**
 * 시안의 빛나는 뇌 모형. canvas에 그리고 정리 함수를 돌려준다. WebGL을 쓸 수 없으면 null (포스터 이미지가 남는다).
 * hero: 마우스 위치에 따라 시점이 움직이는 영역
 */
export function createBrain(
  canvas: HTMLCanvasElement,
  hero: HTMLElement,
  themeName: keyof typeof THEMES,
  onReady: () => void,
) {
  // 시안(three r150)과 같은 색이 나오도록 색 공간 변환을 끈다
  T.ColorManagement.enabled = false;
  const theme = THEMES[themeName];
  const dark = themeName === "dark";
  const lite = window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;

  let renderer: T.WebGLRenderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.outputColorSpace = T.LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.25 : 1.75));

  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(42, 1, 0.1, 100);
  cam.position.set(0, 0.2, 13);
  const g = new T.Group();
  g.scale.setScalar(1.2);
  scene.add(g);

  let seed = 17;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // ===== transparent anatomical brain with fibre network =====
  const blend = dark ? T.AdditiveBlending : T.NormalBlending;
  const perm = new Uint8Array(512);
  {
    const pp: number[] = [];
    for (let i = 0; i < 256; i++) pp.push(i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = pp[i];
      pp[i] = pp[j];
      pp[j] = t;
    }
    for (let i = 0; i < 512; i++) perm[i] = pp[i & 255];
  }
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const grad = (h: number, x: number, y: number, z: number) => {
    const u = h < 8 ? x : y,
      v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return (h & 1 ? -u : u) + (h & 2 ? -v : v);
  };
  const noise = (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255,
      Y = Math.floor(y) & 255,
      Z = Math.floor(z) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    z -= Math.floor(z);
    const u = fade(x),
      v = fade(y),
      w = fade(z);
    const A = perm[X] + Y,
      AA = perm[A] + Z,
      AB = perm[A + 1] + Z,
      B = perm[X + 1] + Y,
      BA = perm[B] + Z,
      BB = perm[B + 1] + Z;
    const l = (a: number, b: number, t: number) => a + (b - a) * t;
    return l(
      l(
        l(grad(perm[AA] & 15, x, y, z), grad(perm[BA] & 15, x - 1, y, z), u),
        l(grad(perm[AB] & 15, x, y - 1, z), grad(perm[BB] & 15, x - 1, y - 1, z), u),
        v,
      ),
      l(
        l(grad(perm[AA + 1] & 15, x, y, z - 1), grad(perm[BA + 1] & 15, x - 1, y, z - 1), u),
        l(grad(perm[AB + 1] & 15, x, y - 1, z - 1), grad(perm[BB + 1] & 15, x - 1, y - 1, z - 1), u),
        v,
      ),
      w,
    );
  };
  // lobes (local: x lateral, y up, z front) — tall rounded dome, temporal lobe below, occipital pole behind
  const LOBES = [
    [0.0, 0.5, 0.05, 1.0, 1.75, 2.0],
    [0.02, 0.3, 1.25, 0.95, 1.35, 1.15],
    [0.02, 0.25, -1.35, 0.92, 1.25, 1.15],
    [0.18, -0.65, 0.45, 0.88, 0.75, 1.45],
  ];
  const rayLen = (dx: number, dy: number, dz: number) => {
    let best = 0;
    for (const L of LOBES) {
      const ax = dx / L[3],
        ay = dy / L[4],
        az = dz / L[5];
      const cx0 = -L[0] / L[3],
        cy0 = -L[1] / L[4],
        cz0 = -L[2] / L[5];
      const A = ax * ax + ay * ay + az * az,
        B = 2 * (ax * cx0 + ay * cy0 + az * cz0),
        C = cx0 * cx0 + cy0 * cy0 + cz0 * cz0 - 1;
      const disc = B * B - 4 * A * C;
      if (disc < 0) continue;
      const t = (-B + Math.sqrt(disc)) / (2 * A);
      if (t > 0) best += Math.pow(t, 8);
    }
    return Math.pow(best, 1 / 8);
  };
  const HX = 0.86,
    HY = 0.15;
  const nAt = (x: number, y: number, z: number, side: number) => {
    const sx = x * side + (side > 0 ? 0 : 7.3);
    return noise(sx * 0.9 + 3.1, y * 0.9, z * 0.9) + 0.45 * noise(sx * 1.9, y * 1.9 + 5.2, z * 1.9);
  };
  const surf = (dx: number, dy: number, dz: number, side: number, inset = 1): Vec4 => {
    const r = rayLen(dx, dy, dz);
    let x = dx * r,
      y = dy * r,
      z = dz * r;
    const crest = Math.pow(0.5 + 0.5 * Math.sin(nAt(x, y, z, side) * 15.0), 0.55);
    const fy = -0.05 - 0.17 * (z - 0.5);
    const syl = z > -0.6 && z < 1.8 && x > 0.55 ? Math.exp(-((y - fy) * (y - fy)) / 0.008) : 0;
    const medial = x < -0.6 ? 0.3 : 1;
    const k = (1 - (0.075 * (1 - crest) + 0.1 * syl) * medial) * inset;
    x *= k;
    y *= k;
    z *= k;
    if (x < -0.72) x = -0.72 - (-x - 0.72) * 0.4;
    return [side * (x + HX), y + HY, z, crest * (1 - syl)];
  };
  const cA = new T.Color(theme.colA),
    cB = new T.Color(theme.colB),
    cC = new T.Color(theme.colC),
    tmp = new T.Color();
  const colorAt = (y: number, z: number) => {
    const t = Math.min(1, Math.max(0, ((2.4 - z) / 4.9) * 0.62 + ((y + 1.0) / 3.2) * 0.38));
    if (t < 0.5) tmp.copy(cA).lerp(cB, t * 2);
    else tmp.copy(cB).lerp(cC, (t - 0.5) * 2);
    return tmp;
  };
  // transparent cortex shell: rim + sulci lines
  const shellMat = new T.ShaderMaterial({
    uniforms: { uOp: { value: theme.shell } },
    vertexShader:
      "attribute float aCrest; attribute vec3 color; varying vec3 vC; varying vec3 vN; varying vec3 vV; varying float vK; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = -mv.xyz; vC = color; vK = aCrest; gl_Position = projectionMatrix * mv; }",
    fragmentShader:
      "uniform float uOp; varying vec3 vC; varying vec3 vN; varying vec3 vV; varying float vK; void main(){ float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2); float groove = smoothstep(0.55, 0.95, 1.0 - vK); float a = (0.02 + fr * 0.55 + groove * 0.4) * uOp; gl_FragColor = vec4(vC * (0.6 + fr * 0.6), a); }",
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: blend,
  });
  const buildShell = (fn: (x: number, y: number, z: number) => Vec4, ws: number, hs: number) => {
    const geo = new T.SphereGeometry(1, ws, hs);
    const p = geo.attributes.position,
      cr = new Float32Array(p.count),
      col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const v = fn(p.getX(i), p.getY(i), p.getZ(i));
      p.setXYZ(i, v[0], v[1], v[2]);
      cr[i] = v[3];
      const c = colorAt(v[1], v[2]);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    geo.setAttribute("aCrest", new T.BufferAttribute(cr, 1));
    geo.setAttribute("color", new T.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    g.add(new T.Mesh(geo, shellMat));
  };
  buildShell((x, y, z) => surf(x, y, z, -1), lite ? 120 : 200, lite ? 86 : 140);
  buildShell((x, y, z) => surf(x, y, z, 1), lite ? 120 : 200, lite ? 86 : 140);
  // cerebellum: two large lobes tucked under the occipital lobe, with folia
  const CB = (x: number, y: number, z: number, side: number): Vec4 => {
    const fol = Math.abs(Math.sin(30 * y + 1.5 * z));
    const k = 1 - 0.05 * (1 - Math.sqrt(fol));
    return [side * 0.64 + x * 0.88 * k, -1.15 + y * 0.7 * k, -1.55 + z * 1.0 * k, Math.sqrt(fol)];
  };
  buildShell((x, y, z) => CB(x, y, z, -1), 120, 90);
  buildShell((x, y, z) => CB(x, y, z, 1), 120, 90);
  // brainstem
  const BS = (x: number, y: number, z: number): Vec4 => {
    const t = (y + 1) / 2;
    const r = 0.22 + 0.16 * t;
    return [x * r, -2.7 + t * 1.9, -0.55 - (1 - t) * 0.35 + z * r, 0.85];
  };
  buildShell(BS, 48, 30);
  // fibres: most follow the gyri contours, the rest wander
  const fib: number[] = [],
    fcol: number[] = [],
    dots: number[] = [];
  const pushSeg = (a: number[], b: number[]) => {
    fib.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    const c1 = colorAt(a[1], a[2]).clone(),
      c2 = colorAt(b[1], b[2]);
    fcol.push(c1.r, c1.g, c1.b, c2.r, c2.g, c2.b);
  };
  const e = 0.01;
  for (let s = 0, FN = lite ? 500 : 1200; s < FN; s++) {
    const side = s % 2 ? 1 : -1;
    const d = new T.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize();
    if (d.x < -0.3) d.x = -d.x * 0.5;
    d.normalize();
    const contour = rnd() < 0.72,
      sign = rnd() < 0.5 ? 1 : -1,
      ph = rnd() * 6.28;
    let prev: number[] | null = null;
    for (let k = 0; k < 46; k++) {
      const r = rayLen(d.x, d.y, d.z);
      const px = d.x * r,
        py = d.y * r,
        pz = d.z * r;
      let t;
      if (contour) {
        const gx = nAt(px + e, py, pz, side) - nAt(px - e, py, pz, side),
          gy = nAt(px, py + e, pz, side) - nAt(px, py - e, pz, side),
          gz = nAt(px, py, pz + e, side) - nAt(px, py, pz - e, side);
        t = new T.Vector3().crossVectors(d, new T.Vector3(gx, gy, gz));
        if (t.lengthSq() < 1e-10) break;
        t.normalize().multiplyScalar(sign);
        t.add(new T.Vector3(Math.sin(k * 0.9 + ph), Math.cos(k * 0.7 + ph), 0).multiplyScalar(0.25));
      } else {
        t = new T.Vector3(
          0.5 * Math.sin(2.2 * d.y + 1.4 * d.z + ph) + 0.3 * Math.sin(k * 1.1 + ph),
          0.5 * Math.sin(1.8 * d.z - 2.1 * d.x + ph) + 0.3 * Math.cos(k * 0.9 + ph),
          sign,
        );
      }
      t.sub(d.clone().multiplyScalar(t.dot(d)));
      d.add(t.normalize().multiplyScalar(0.022)).normalize();
      if (d.x < -0.92) break;
      const q = surf(d.x, d.y, d.z, side, 0.99);
      if (prev) pushSeg(prev, q);
      if (k % 15 === 7 && rnd() < 0.45) dots.push(q[0], q[1], q[2]);
      prev = q;
    }
  }
  // cerebellar striations
  for (const side of [-1, 1])
    for (let i = 0; i < 26; i++) {
      const yy = -0.95 + (i / 25) * 1.9;
      let prev: number[] | null = null;
      for (let a = -Math.PI * 0.95; a <= Math.PI * 0.95; a += 0.08) {
        const rr = Math.sqrt(Math.max(0, 1 - yy * yy));
        const q = CB(Math.cos(a) * rr * side, yy, Math.sin(a) * rr, side);
        const pt = [q[0], q[1], q[2]];
        if (prev) pushSeg(prev, pt);
        prev = pt;
      }
    }
  const fg = new T.BufferGeometry();
  fg.setAttribute("position", new T.Float32BufferAttribute(fib, 3));
  fg.setAttribute("color", new T.Float32BufferAttribute(fcol, 3));
  g.add(
    new T.LineSegments(
      fg,
      new T.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: theme.fiber,
        depthWrite: false,
        blending: blend,
      }),
    ),
  );
  const tc = document.createElement("canvas");
  tc.width = tc.height = 64;
  const cx = tc.getContext("2d")!;
  const gr = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.3, "rgba(255,255,255,0.8)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  cx.fillStyle = gr;
  cx.fillRect(0, 0, 64, 64);
  const tex = new T.CanvasTexture(tc);
  const dg = new T.BufferGeometry();
  dg.setAttribute("position", new T.Float32BufferAttribute(dots, 3));
  g.add(
    new T.Points(
      dg,
      new T.PointsMaterial({
        size: 0.075,
        map: tex,
        color: theme.dot,
        transparent: true,
        depthWrite: false,
        blending: blend,
      }),
    ),
  );
  // neuron network inside with travelling signals
  const nodes: number[][] = [];
  while (nodes.length < (lite ? 50 : 90)) {
    const side = nodes.length % 2 ? 1 : -1;
    const d = new T.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1);
    const len = d.length();
    if (len > 1 || len < 0.15) continue;
    const q = surf(d.x / len, d.y / len, d.z / len, side, len * 0.8);
    nodes.push([q[0], q[1], q[2]]);
  }
  const ng = new T.BufferGeometry();
  ng.setAttribute("position", new T.Float32BufferAttribute(nodes.flat(), 3));
  g.add(
    new T.Points(
      ng,
      new T.PointsMaterial({
        size: 0.15,
        map: tex,
        color: theme.node,
        transparent: true,
        depthWrite: false,
        blending: blend,
      }),
    ),
  );
  const edges: number[][] = [],
    lp: number[] = [];
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i],
        b = nodes[j];
      if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.95) {
        edges.push([i, j]);
        lp.push(...a, ...b);
      }
    }
  const lg = new T.BufferGeometry();
  lg.setAttribute("position", new T.Float32BufferAttribute(lp, 3));
  g.add(
    new T.LineSegments(
      lg,
      new T.LineBasicMaterial({
        color: theme.node,
        transparent: true,
        opacity: theme.net,
        depthWrite: false,
        blending: blend,
      }),
    ),
  );
  const PN = 40,
    pulses: { e: number; t: number; s: number }[] = [],
    pp = new Float32Array(PN * 3);
  for (let i = 0; i < PN; i++) pulses.push({ e: Math.floor(rnd() * edges.length), t: rnd(), s: 0.008 + rnd() * 0.012 });
  const pg = new T.BufferGeometry();
  pg.setAttribute("position", new T.BufferAttribute(pp, 3));
  g.add(
    new T.Points(
      pg,
      new T.PointsMaterial({
        size: 0.2,
        map: tex,
        color: theme.pulse,
        transparent: true,
        depthWrite: false,
        blending: blend,
      }),
    ),
  );
  const placePulses = () => {
    for (let i = 0; i < PN; i++) {
      const p = pulses[i],
        ed = edges[p.e];
      if (!ed) continue;
      const a = nodes[ed[0]],
        b = nodes[ed[1]];
      pp[i * 3] = a[0] + (b[0] - a[0]) * p.t;
      pp[i * 3 + 1] = a[1] + (b[1] - a[1]) * p.t;
      pp[i * 3 + 2] = a[2] + (b[2] - a[2]) * p.t;
    }
    pg.attributes.position.needsUpdate = true;
  };
  placePulses();
  g.rotation.set(0.06, -1.5, 0);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let raf = 0;
  let visible = true;
  let ready = false;
  let time = 0;
  let mouseX = 0;
  let mouseY = 0;
  // 드래그로 돌린 각도와 놓은 뒤 남는 속도
  let turnY = 0;
  let turnX = 0;
  let speedY = 0;
  let speedX = 0;
  let pointer: number | null = null;
  let lastX = 0;
  let lastY = 0;

  const render = () => {
    renderer.render(scene, cam);
    if (!ready) {
      ready = true;
      onReady();
    }
  };

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    g.position.x = cam.aspect > 1.2 ? 4.4 : 0;
    if (reduced.matches) render();
  };

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    pointer = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    speedX = speedY = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  const onDrag = (e: PointerEvent) => {
    if (e.pointerId !== pointer) return;
    speedY = (e.clientX - lastX) * 0.008;
    speedX = (e.clientY - lastY) * 0.008;
    lastX = e.clientX;
    lastY = e.clientY;
    turnY += speedY;
    turnX = clamp(turnX + speedX);
    if (reduced.matches) {
      g.rotation.set(0.06 + turnX, -1.5 + turnY, 0);
      render();
    }
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerId === pointer) pointer = null;
  };
  const onHover = (e: PointerEvent) => {
    const b = hero.getBoundingClientRect();
    mouseX = (e.clientX - b.left) / b.width - 0.5;
    mouseY = (e.clientY - b.top) / b.height - 0.5;
  };

  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    if (pointer === null) {
      turnY += speedY;
      turnX = clamp(turnX + speedX);
      speedY = Math.abs(speedY) < 1e-4 ? 0 : speedY * 0.94;
      speedX = Math.abs(speedX) < 1e-4 ? 0 : speedX * 0.94;
    }
    const busy = pointer !== null || speedX !== 0 || speedY !== 0;
    if (!busy) time += 0.004;
    g.rotation.y = -1.5 + Math.sin(time) * 0.3 + turnY;
    if (busy) g.rotation.x = 0.06 + turnX;
    else g.rotation.x += (0.06 + turnX + mouseY * 0.25 - g.rotation.x) * 0.04;
    cam.position.x += (mouseX * 1.8 - cam.position.x) * 0.04;
    cam.lookAt(0, 0, 0);
    for (const p of pulses) {
      p.t += p.s;
      if (p.t > 1) {
        p.t = 0;
        p.e = Math.floor(Math.random() * edges.length);
      }
    }
    placePulses();
    render();
  };

  const applyMotion = () => {
    cancelAnimationFrame(raf);
    if (reduced.matches) {
      cam.lookAt(0, 0, 0);
      render();
    } else loop();
  };

  const resizeObserver = new ResizeObserver(resize);
  const visibleObserver = new IntersectionObserver((es) => (visible = es[es.length - 1].isIntersecting), {
    rootMargin: "100px 0px",
  });
  resize();
  resizeObserver.observe(canvas);
  visibleObserver.observe(canvas);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onDrag);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  hero.addEventListener("pointermove", onHover);
  reduced.addEventListener("change", applyMotion);
  applyMotion();

  return () => {
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    visibleObserver.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onDrag);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
    hero.removeEventListener("pointermove", onHover);
    reduced.removeEventListener("change", applyMotion);
    // 캔버스는 테마마다 새로 만들므로 WebGL 자원을 통째로 반납한다
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
