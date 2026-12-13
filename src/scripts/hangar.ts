// Escena 3D de la portada, en Canvas 2D con proyección en perspectiva propia (sin dependencias):
//  - Hangar de fondo: piso en grilla que avanza, columnas con luces de advertencia,
//    luces de pista y polvo flotando a contraluz.
//  - Anillos orbitales alrededor de NODUS: la mitad trasera se dibuja detrás del monitor
//    y la delantera por encima, así los nodos pasan por delante y por detrás de la imagen.
// La animación se pausa fuera de pantalla o con la pestaña oculta, y queda estática con
// movimiento reducido.

interface Surface {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  dpr: number;
  maxDpr: number;
}

interface Ring {
  r: number;
  tx: number;
  tz: number;
  speed: number;
  rgb: string;
  nodes: number[];
  dash: boolean;
  ticks: boolean;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  s: number;
  warm: boolean;
}

const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const coarse = matchMedia("(pointer: coarse)");
const GREEN = "125,255,90";
const ORANGE = "255,154,61";
const PALE = "200,255,180";

let stopActive: (() => void) | null = null;

function makeSurface(canvas: HTMLCanvasElement | null, maxDpr: number): Surface | null {
  const ctx = canvas?.getContext("2d");
  return canvas && ctx ? { canvas, ctx, w: 0, h: 0, dpr: 0, maxDpr } : null;
}

function fit(s: Surface) {
  const r = s.canvas.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, s.maxDpr);
  const w = Math.max(1, Math.round(r.width));
  const h = Math.max(1, Math.round(r.height));
  if (w === s.w && h === s.h && dpr === s.dpr) return;
  s.w = w;
  s.h = h;
  s.dpr = dpr;
  s.canvas.width = Math.round(w * dpr);
  s.canvas.height = Math.round(h * dpr);
  s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// Destello pre-renderizado: dibujar un sprite es mucho más barato que shadowBlur.
function glowSprite(rgb: string, size = 64) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) return c;
  const half = size / 2;
  const grd = g.createRadialGradient(half, half, 0, half, half, half);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.16, `rgba(${rgb},1)`);
  grd.addColorStop(0.42, `rgba(${rgb},0.32)`);
  grd.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function mount() {
  const hangarCanvas = document.querySelector<HTMLCanvasElement>("[data-hangar]");
  const backCanvas = document.querySelector<HTMLCanvasElement>('[data-orbit="back"]');
  const frontCanvas = document.querySelector<HTMLCanvasElement>('[data-orbit="front"]');
  const anchor = hangarCanvas ?? backCanvas;
  if (!anchor || anchor.dataset.mounted) return;
  anchor.dataset.mounted = "1";
  stopActive?.();

  const light = coarse.matches;
  const hangar = makeSurface(hangarCanvas, light ? 1.25 : 1.5);
  const back = makeSurface(backCanvas, light ? 1.5 : 2);
  const front = makeSurface(frontCanvas, light ? 1.5 : 2);
  const stage = document.querySelector<HTMLElement>("[data-stage]");
  const scene = anchor.closest<HTMLElement>("[data-scene]") ?? anchor.parentElement;
  const timecode = document.querySelector<HTMLElement>("[data-timecode]");
  const sync = document.querySelector<HTMLElement>("[data-sync]");

  const sprites = { green: glowSprite(GREEN), orange: glowSprite(ORANGE), pale: glowSprite(PALE) };
  const particles: Particle[] = Array.from({ length: light ? 36 : 90 }, () => ({
    x: rand(-10, 10),
    y: rand(0, 6.5),
    z: rand(1.5, 26),
    s: rand(0.5, 1.6),
    warm: Math.random() < 0.18,
  }));

  const rings: Ring[] = [
    { r: 0.4, tx: 1.2, tz: -0.34, speed: 0.22, rgb: GREEN, nodes: [0, 2.3, 4.4], dash: false, ticks: true },
    { r: 0.345, tx: 1.36, tz: 0.44, speed: -0.16, rgb: ORANGE, nodes: [1.2, 3.9], dash: true, ticks: false },
    { r: 0.29, tx: 1.08, tz: 0.06, speed: 0.31, rgb: PALE, nodes: [0.6], dash: false, ticks: false },
  ];

  // Puntero suavizado, de -1 a 1 respecto del centro de la ventana.
  let px = 0;
  let py = 0;
  let tpx = 0;
  let tpy = 0;
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tpx = (e.clientX / innerWidth) * 2 - 1;
    tpy = (e.clientY / innerHeight) * 2 - 1;
  };
  if (!reduce.matches && !light) addEventListener("pointermove", onPointer, { passive: true });

  // ---- Hangar -----------------------------------------------------------------
  function drawHangar(s: Surface, t: number, dt: number) {
    const { ctx, w, h } = s;
    ctx.clearRect(0, 0, w, h);
    const horizon = h * (0.6 + py * 0.02);
    const cx = w * (0.5 + px * 0.035);
    const f = h * 0.95;
    const camH = 1.7;
    const camX = px * 0.9;
    const speed = 0.55;
    const spacing = 1.6;
    const zNear = 0.9;
    const zFar = 38;
    const offset = (t * speed) % spacing;
    const scale = h / 760;

    ctx.lineWidth = 1;

    // Líneas longitudinales que fugan al horizonte.
    for (let i = -14; i <= 14; i++) {
      const x = i * 1.25 - camX;
      ctx.strokeStyle = `rgba(${GREEN},${i === 0 ? 0.2 : 0.1})`;
      ctx.beginPath();
      ctx.moveTo(cx + (x / zNear) * f, horizon + (camH / zNear) * f);
      ctx.lineTo(cx + (x / zFar) * f, horizon + (camH / zFar) * f);
      ctx.stroke();
    }

    // Líneas transversales que avanzan hacia la cámara.
    for (let k = 0; k < 26; k++) {
      const z = zNear + k * spacing - offset;
      if (z < 0.55) continue;
      const y = horizon + (camH / z) * f;
      if (y > h + 2) continue;
      const a = Math.max(0, 1 - z / zFar) * 0.26;
      ctx.strokeStyle = `rgba(${GREEN},${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(cx + ((-17.5 - camX) / z) * f, y);
      ctx.lineTo(cx + ((17.5 - camX) / z) * f, y);
      ctx.stroke();
    }

    // Niebla en el horizonte para fundir las líneas lejanas.
    const fog = ctx.createLinearGradient(0, horizon - 1, 0, horizon + h * 0.2);
    fog.addColorStop(0, "rgba(4,6,5,1)");
    fog.addColorStop(1, "rgba(4,6,5,0)");
    ctx.fillStyle = fog;
    ctx.fillRect(0, horizon - 1, w, h * 0.2 + 1);

    // Resplandor del horizonte.
    const glow = ctx.createLinearGradient(0, horizon - h * 0.16, 0, horizon + h * 0.06);
    glow.addColorStop(0, `rgba(${GREEN},0)`);
    glow.addColorStop(0.75, `rgba(${GREEN},0.08)`);
    glow.addColorStop(1, `rgba(${GREEN},0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, horizon - h * 0.16, w, h * 0.22);

    // Luces de pista: una onda que viaja hacia la cámara.
    for (let k = 0; k < 26; k++) {
      const z = zNear + k * spacing - offset;
      if (z < 1.2) continue;
      const y = horizon + (camH / z) * f;
      if (y > h) continue;
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.2 - z * 0.55);
      const size = Math.max(1.2, (3.4 / z) * scale * 6);
      ctx.globalAlpha = Math.max(0, 1 - z / zFar) * (0.3 + 0.7 * pulse);
      for (const side of [-0.75, 0.75]) {
        const x = cx + ((side - camX) / z) * f;
        ctx.drawImage(sprites.orange, x - size, y - size, size * 2, size * 2);
      }
    }
    ctx.globalAlpha = 1;

    // Columnas del hangar (de lejos a cerca para que se superpongan bien).
    const pSpacing = 6.4;
    const pOff = (t * speed) % pSpacing;
    for (let k = 6; k >= 0; k--) {
      const z = 2.2 + k * pSpacing - pOff;
      if (z < 1.3) continue;
      const fade = Math.max(0, 1 - z / 30);
      for (const side of [-1, 1]) {
        const xw = side * 6.6 - camX;
        const xa = cx + ((xw - 0.3) / z) * f;
        const xb = cx + ((xw + 0.3) / z) * f;
        const yb = horizon + (camH / z) * f;
        const yt = horizon - ((7 - camH) / z) * f;
        ctx.fillStyle = `rgba(9,14,11,${(0.9 * fade).toFixed(3)})`;
        ctx.fillRect(xa, yt, xb - xa, yb - yt);
        const xe = side < 0 ? xb : xa;
        ctx.strokeStyle = `rgba(${GREEN},${(0.34 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(xe, yt);
        ctx.lineTo(xe, yb);
        ctx.stroke();
        // Franjas de peligro en la base de la columna.
        const hy = horizon + ((camH - 0.55) / z) * f;
        ctx.fillStyle = `rgba(${ORANGE},${(0.28 * fade).toFixed(3)})`;
        ctx.fillRect(xa, hy, xb - xa, Math.max(1, yb - hy));
        const ly = horizon - ((4.8 - camH) / z) * f;
        const on = Math.sin(t * 2.4 + k * 1.7 + side) > 0.55 ? 1 : 0.22;
        const ls = Math.max(3, (9 / z) * scale * 3);
        ctx.globalAlpha = fade * on;
        ctx.drawImage(sprites.orange, xe - ls, ly - ls, ls * 2, ls * 2);
        ctx.globalAlpha = 1;
      }
    }

    // Polvo flotando a contraluz.
    for (const p of particles) {
      p.y += dt * 0.12 * p.s;
      p.z -= dt * speed * 0.55;
      if (p.z < 1.2 || p.y > 7) {
        p.z = rand(18, 26);
        p.y = rand(0, 2);
        p.x = rand(-10, 10);
      }
      const x = cx + ((p.x - camX) / p.z) * f;
      const y = horizon - ((p.y - camH) / p.z) * f;
      if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue;
      const a = Math.max(0, 1 - p.z / 26) * 0.75;
      const size = Math.max(0.8, (p.s * 2.6) / p.z * scale * 3);
      ctx.fillStyle = `rgba(${p.warm ? ORANGE : PALE},${a.toFixed(3)})`;
      ctx.fillRect(x, y, size, size);
    }
  }

  // ---- Anillos orbitales ---------------------------------------------------------
  const SEG = 128;
  const pt = { x: 0, y: 0, z: 0 };

  function project(ring: Ring, theta: number, radius: number, gx: number, gy: number, out: typeof pt) {
    const x0 = Math.cos(theta) * radius;
    const y0 = Math.sin(theta) * radius;
    // Inclinación propia del anillo: rotación en X y luego en Z.
    const y1 = y0 * Math.cos(ring.tx);
    const z1 = y0 * Math.sin(ring.tx);
    const x2 = x0 * Math.cos(ring.tz) - y1 * Math.sin(ring.tz);
    const y2 = x0 * Math.sin(ring.tz) + y1 * Math.cos(ring.tz);
    // Rotación global según el puntero: Y y luego X.
    const x3 = x2 * Math.cos(gy) + z1 * Math.sin(gy);
    const z3 = -x2 * Math.sin(gy) + z1 * Math.cos(gy);
    out.x = x3;
    out.y = y2 * Math.cos(gx) - z3 * Math.sin(gx);
    out.z = y2 * Math.sin(gx) + z3 * Math.cos(gx);
  }

  function drawOrbits(t: number) {
    if (!back || !front) return;
    const w = front.w;
    const h = front.h;
    back.ctx.clearRect(0, 0, back.w, back.h);
    front.ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const unit = Math.min(w, h * 1.25);
    const F = unit * 2.4;
    const gy = px * 0.34 + Math.sin(t * 0.21) * 0.1;
    const gx = -py * 0.22 + Math.sin(t * 0.17) * 0.05;

    for (const ring of rings) {
      const R = ring.r * unit;
      const spin = t * ring.speed * 0.35;
      // Trazo del anillo: segmentos agrupados por lado (detrás/delante).
      for (const layer of [back, front]) {
        const isFront = layer === front;
        const c = layer.ctx;
        c.setLineDash(ring.dash ? [6, 7] : []);
        c.lineDashOffset = -t * 18;
        for (const pass of isFront ? [0, 1] : [1]) {
          c.lineWidth = pass === 0 ? 5 : 1.2;
          c.strokeStyle = `rgba(${ring.rgb},${pass === 0 ? 0.09 : isFront ? 0.8 : 0.26})`;
          c.beginPath();
          let drawing = false;
          for (let i = 0; i <= SEG; i++) {
            const th = (i / SEG) * Math.PI * 2 + spin;
            project(ring, th, R, gx, gy, pt);
            const s = F / (F + pt.z);
            const sx = cx + pt.x * s;
            const sy = cy + pt.y * s;
            const visible = isFront ? pt.z <= 0 : pt.z > 0;
            if (visible) {
              if (drawing) c.lineTo(sx, sy);
              else {
                c.moveTo(sx, sy);
                drawing = true;
              }
            } else drawing = false;
          }
          c.stroke();
        }
      }

      // Marcas de dial sobre el anillo principal.
      if (ring.ticks) {
        for (let i = 0; i < 48; i++) {
          const th = (i / 48) * Math.PI * 2 + spin;
          project(ring, th, R, gx, gy, pt);
          const s1 = F / (F + pt.z);
          const ax = cx + pt.x * s1;
          const ay = cy + pt.y * s1;
          const isFront = pt.z <= 0;
          project(ring, th, R * (i % 4 === 0 ? 1.07 : 1.035), gx, gy, pt);
          const s2 = F / (F + pt.z);
          const c = (isFront ? front : back).ctx;
          c.setLineDash([]);
          c.lineWidth = 1;
          c.strokeStyle = `rgba(${ring.rgb},${isFront ? 0.55 : 0.18})`;
          c.beginPath();
          c.moveTo(ax, ay);
          c.lineTo(cx + pt.x * s2, cy + pt.y * s2);
          c.stroke();
        }
      }

      // Nodos de datos con estela.
      const sprite = ring.rgb === ORANGE ? sprites.orange : ring.rgb === GREEN ? sprites.green : sprites.pale;
      for (const n of ring.nodes) {
        for (let k = 5; k >= 0; k--) {
          const th = n + t * ring.speed * 1.6 - k * 0.045 * Math.sign(ring.speed);
          project(ring, th, R, gx, gy, pt);
          const s = F / (F + pt.z);
          const isFront = pt.z <= 0;
          const c = (isFront ? front : back).ctx;
          const size = (k === 0 ? 20 : 11 - k) * s * (unit / 520);
          c.globalAlpha = (k === 0 ? 1 : 0.42 - k * 0.07) * (isFront ? 1 : 0.4);
          c.drawImage(sprite, cx + pt.x * s - size, cy + pt.y * s - size, size * 2, size * 2);
        }
      }
      back.ctx.globalAlpha = 1;
      front.ctx.globalAlpha = 1;
    }
  }

  // ---- Lecturas del monitor -------------------------------------------------------
  // Se edita el nodo de texto existente y solo cuando cambia: reemplazar el contenido en
  // cada cuadro obligaba a rehacer el layout 60 veces por segundo.
  const textOf = (el: HTMLElement | null): Text | null => {
    if (!el) return null;
    if (el.childNodes.length !== 1 || el.firstChild?.nodeType !== Node.TEXT_NODE) el.replaceChildren(document.createTextNode(el.textContent ?? ""));
    return el.firstChild as Text;
  };
  const timeText = textOf(timecode);
  const syncText = textOf(sync);
  const two = (n: number) => String(n).padStart(2, "0");
  let syncAt = 0;
  function readouts(t: number) {
    if (timeText) {
      const frames = Math.floor(t * 24);
      const ff = frames % 24;
      const ss = Math.floor(frames / 24) % 60;
      const mm = Math.floor(frames / 1440) % 60;
      const hh = Math.floor(frames / 86400);
      const label = `${two(hh)}:${two(mm)}:${two(ss)}:${two(ff)}`;
      if (timeText.data !== label) timeText.data = label;
    }
    if (syncText && t - syncAt > 0.7) {
      syncAt = t;
      syncText.data = (97.2 + Math.random() * 2.4).toFixed(1);
    }
  }

  // ---- Bucle --------------------------------------------------------------------
  const surfaces = [hangar, back, front].filter((s): s is Surface => !!s);
  const fitAll = () => surfaces.forEach(fit);
  let t = 8;
  let last = 0;
  let frame = 0;
  let inView = true;
  let running = false;

  const render = (dt: number) => {
    px += (tpx - px) * 0.05;
    py += (tpy - py) * 0.05;
    if (hangar) drawHangar(hangar, t, dt);
    drawOrbits(t);
    readouts(t);
    if (stage) {
      stage.style.setProperty("--px", px.toFixed(3));
      stage.style.setProperty("--py", py.toFixed(3));
    }
  };

  // Tope de ~90 cuadros por segundo: en pantallas de 120/144 Hz la escena se ve igual y cuesta
  // la mitad. Si en un equipo lento cada cuadro tarda más de 12 ms en promedio, la escena pasa a
  // ~30 cuadros por segundo para no trabar el scroll ni los clics.
  let minGap = 11;
  let costAvg = 0;
  let samples = 0;

  const loop = (now: number) => {
    if (!anchor.isConnected) {
      stop();
      return;
    }
    frame = requestAnimationFrame(loop);
    if (last && now - last < minGap) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    t += dt;
    const began = performance.now();
    render(dt);
    costAvg += (performance.now() - began - costAvg) * 0.1;
    if (++samples > 30 && costAvg > 12) minGap = 30;
  };

  const start = () => {
    if (running || reduce.matches || !inView || document.hidden) return;
    running = true;
    last = 0;
    frame = requestAnimationFrame(loop);
  };

  const pause = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const ro = new ResizeObserver(() => {
    fitAll();
    if (!running) render(0);
  });
  surfaces.forEach((s) => ro.observe(s.canvas));

  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else pause();
    },
    { threshold: 0 },
  );
  if (scene) io.observe(scene);

  const onVisibility = () => (document.hidden ? pause() : start());
  document.addEventListener("visibilitychange", onVisibility);

  function stop() {
    pause();
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    removeEventListener("pointermove", onPointer);
    if (stopActive === stop) stopActive = null;
  }
  stopActive = stop;

  fitAll();
  render(0);
  start();
}
