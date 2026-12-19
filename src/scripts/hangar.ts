// Escena 3D de la portada, en Canvas 2D con proyección en perspectiva propia (sin dependencias):
//  - Hangar de fondo: piso en grilla que avanza, columnas con luces de advertencia,
//    luces de pista y polvo flotando a contraluz.
//  - Anillos orbitales alrededor de NODUS: la mitad trasera se dibuja detrás del monitor
//    y la delantera por encima, así los nodos pasan por delante y por detrás de la imagen.
// La animación se pausa fuera de pantalla o con la pestaña oculta, y queda estática con
// movimiento reducido.

interface SurfaceCache {
  h: number;
  hy: number;
  fog: CanvasGradient;
  glow: CanvasGradient;
}

interface Surface {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  dpr: number;
  maxDpr: number;
  cache: SurfaceCache | null;
}

interface RingStyles {
  glow: string;
  front: string;
  back: string;
  tickFront: string;
  tickBack: string;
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
  ctxr: number;
  stx: number;
  ctz: number;
  stz: number;
  styles: RingStyles;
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
const TAU = Math.PI * 2;
const TICKS = 24;
const NO_DASH: number[] = [];
const DASH: number[] = [6, 7];
const TRACK_SIDES = [-0.75, 0.75];
const COLUMN_SIDES = [-1, 1];

// Colores fijos reutilizados: evita crear strings `rgba(...)` en cada cuadro.
const GREEN_LINE = `rgba(${GREEN},0.1)`;
const GREEN_LINE_CENTER = `rgba(${GREEN},0.2)`;
const GREEN_ZERO = `rgba(${GREEN},0)`;
const GREEN_GLOW = `rgba(${GREEN},0.08)`;
const GREEN_SOLID = `rgb(${GREEN})`;
const ORANGE_SOLID = `rgb(${ORANGE})`;
const COLUMN_FILL = "rgb(9,14,11)";
const FOG_TOP = "rgba(4,6,5,1)";
const FOG_BOTTOM = "rgba(4,6,5,0)";

// Paletas precalculadas para el polvo: 8 niveles de opacidad por color.
function particlePalette(rgb: string) {
  return Array.from({ length: 8 }, (_, i) => `rgba(${rgb},${(((i + 0.5) / 8) * 0.75).toFixed(3)})`);
}
const PALE_PARTICLES = particlePalette(PALE);
const WARM_PARTICLES = particlePalette(ORANGE);

// Ángulos base del círculo unitario (se rotan por cuadro con seno/coseno del spin).
const SEG = coarse.matches ? 48 : 64;
const CIRCLE_COS = new Float64Array(SEG + 1);
const CIRCLE_SIN = new Float64Array(SEG + 1);
for (let i = 0; i <= SEG; i++) {
  const th = (i / SEG) * TAU;
  CIRCLE_COS[i] = Math.cos(th);
  CIRCLE_SIN[i] = Math.sin(th);
}
const TICK_COS = new Float64Array(TICKS);
const TICK_SIN = new Float64Array(TICKS);
for (let i = 0; i < TICKS; i++) {
  const th = (i / TICKS) * TAU;
  TICK_COS[i] = Math.cos(th);
  TICK_SIN[i] = Math.sin(th);
}

let stopActive: (() => void) | null = null;

function makeSurface(canvas: HTMLCanvasElement | null, maxDpr: number): Surface | null {
  const ctx = canvas?.getContext("2d");
  return canvas && ctx ? { canvas, ctx, w: 0, h: 0, dpr: 0, maxDpr, cache: null } : null;
}

function fit(s: Surface, quality: number) {
  const r = s.canvas.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, s.maxDpr) * quality;
  const w = Math.max(1, Math.round(r.width));
  const h = Math.max(1, Math.round(r.height));
  if (w === s.w && h === s.h && dpr === s.dpr) return;
  s.w = w;
  s.h = h;
  s.dpr = dpr;
  s.cache = null;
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
  // Techos de DPR más bajos en pantallas retina: la escena es un fondo ambiental y así
  // se redibuja bastante menos superficie por cuadro sin perder el aspecto.
  const hangar = makeSurface(hangarCanvas, light ? 1 : 1.25);
  const back = makeSurface(backCanvas, light ? 1 : 1.5);
  const front = makeSurface(frontCanvas, light ? 1 : 1.5);
  const scene = anchor.closest<HTMLElement>("[data-scene]") ?? anchor.parentElement;
  const timecode = document.querySelector<HTMLElement>("[data-timecode]");
  const sync = document.querySelector<HTMLElement>("[data-sync]");

  const sprites = { green: glowSprite(GREEN), orange: glowSprite(ORANGE), pale: glowSprite(PALE) };
  const particles: Particle[] = Array.from({ length: light ? 16 : 32 }, () => ({
    x: rand(-10, 10),
    y: rand(0, 6.5),
    z: rand(1.5, 26),
    s: rand(0.5, 1.6),
    warm: Math.random() < 0.18,
  }));

  const ringDefs = [
    { r: 0.4, tx: 1.2, tz: -0.34, speed: 0.22, rgb: GREEN, nodes: [0, 2.3, 4.4], dash: false, ticks: true },
    { r: 0.345, tx: 1.36, tz: 0.44, speed: -0.16, rgb: ORANGE, nodes: [1.2, 3.9], dash: true, ticks: false },
    { r: 0.29, tx: 1.08, tz: 0.06, speed: 0.31, rgb: PALE, nodes: [0.6], dash: false, ticks: false },
  ];
  const rings: Ring[] = ringDefs.map((ring) => ({
    ...ring,
    ctxr: Math.cos(ring.tx),
    stx: Math.sin(ring.tx),
    ctz: Math.cos(ring.tz),
    stz: Math.sin(ring.tz),
    styles: {
      glow: `rgba(${ring.rgb},0.09)`,
      front: `rgba(${ring.rgb},0.8)`,
      back: `rgba(${ring.rgb},0.26)`,
      tickFront: `rgba(${ring.rgb},0.55)`,
      tickBack: `rgba(${ring.rgb},0.18)`,
    },
  }));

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

  // Buffers reutilizados por drawHangar (sin asignaciones por cuadro).
  const transX1 = new Float64Array(26);
  const transX2 = new Float64Array(26);
  const transY = new Float64Array(26);
  const transBucket = new Uint8Array(26);
  const TRANS_BUCKETS = 8;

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

    // Líneas longitudinales que fugan al horizonte: dos trazos agrupados en vez de 29.
    ctx.strokeStyle = GREEN_LINE;
    ctx.beginPath();
    const yNear = horizon + (camH / zNear) * f;
    const yFar = horizon + (camH / zFar) * f;
    for (let i = -14; i <= 14; i++) {
      if (i === 0) continue;
      const x = i * 1.25 - camX;
      ctx.moveTo(cx + (x / zNear) * f, yNear);
      ctx.lineTo(cx + (x / zFar) * f, yFar);
    }
    ctx.stroke();

    ctx.strokeStyle = GREEN_LINE_CENTER;
    ctx.beginPath();
    ctx.moveTo(cx + (-camX / zNear) * f, yNear);
    ctx.lineTo(cx + (-camX / zFar) * f, yFar);
    ctx.stroke();

    // Líneas transversales que avanzan hacia la cámara, agrupadas por banda de opacidad.
    let count = 0;
    for (let k = 0; k < 26; k++) {
      const z = zNear + k * spacing - offset;
      if (z < 0.55) continue;
      const y = horizon + (camH / z) * f;
      if (y > h + 2) continue;
      const a = Math.max(0, 1 - z / zFar) * 0.26;
      transX1[count] = cx + ((-17.5 - camX) / z) * f;
      transX2[count] = cx + ((17.5 - camX) / z) * f;
      transY[count] = y;
      transBucket[count] = Math.min(TRANS_BUCKETS - 1, Math.floor((a / 0.26) * TRANS_BUCKETS));
      count++;
    }
    ctx.strokeStyle = GREEN_SOLID;
    for (let b = 0; b < TRANS_BUCKETS; b++) {
      let any = false;
      ctx.beginPath();
      for (let j = 0; j < count; j++) {
        if (transBucket[j] !== b) continue;
        ctx.moveTo(transX1[j], transY[j]);
        ctx.lineTo(transX2[j], transY[j]);
        any = true;
      }
      if (!any) continue;
      ctx.globalAlpha = ((b + 0.5) / TRANS_BUCKETS) * 0.26;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Niebla y resplandor del horizonte: gradientes cacheados (sólo se recrean al cambiar
    // el tamaño o al desplazarse el puntero).
    const hy = Math.round(horizon / 2) * 2;
    let cache = s.cache;
    if (!cache || cache.h !== h || cache.hy !== hy) {
      const fog = ctx.createLinearGradient(0, hy - 1, 0, hy + h * 0.2);
      fog.addColorStop(0, FOG_TOP);
      fog.addColorStop(1, FOG_BOTTOM);
      const glow = ctx.createLinearGradient(0, hy - h * 0.16, 0, hy + h * 0.06);
      glow.addColorStop(0, GREEN_ZERO);
      glow.addColorStop(0.75, GREEN_GLOW);
      glow.addColorStop(1, GREEN_ZERO);
      cache = s.cache = { h, hy, fog, glow };
    }
    ctx.fillStyle = cache.fog;
    ctx.fillRect(0, hy - 1, w, h * 0.2 + 1);
    ctx.fillStyle = cache.glow;
    ctx.fillRect(0, hy - h * 0.16, w, h * 0.22);

    // Luces de pista: una onda que viaja hacia la cámara.
    for (let k = 0; k < 26; k++) {
      const z = zNear + k * spacing - offset;
      if (z < 1.2) continue;
      const y = horizon + (camH / z) * f;
      if (y > h) continue;
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.2 - z * 0.55);
      const size = Math.max(1.2, (3.4 / z) * scale * 6);
      ctx.globalAlpha = Math.max(0, 1 - z / zFar) * (0.3 + 0.7 * pulse);
      for (let s = 0; s < 2; s++) {
        const x = cx + ((TRACK_SIDES[s] - camX) / z) * f;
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
      if (fade <= 0.001) continue;
      for (let s = 0; s < 2; s++) {
        const side = COLUMN_SIDES[s];
        const xw = side * 6.6 - camX;
        const xa = cx + ((xw - 0.3) / z) * f;
        const xb = cx + ((xw + 0.3) / z) * f;
        const yb = horizon + (camH / z) * f;
        const yt = horizon - ((7 - camH) / z) * f;
        ctx.fillStyle = COLUMN_FILL;
        ctx.globalAlpha = 0.9 * fade;
        ctx.fillRect(xa, yt, xb - xa, yb - yt);
        const xe = side < 0 ? xb : xa;
        ctx.strokeStyle = GREEN_SOLID;
        ctx.globalAlpha = 0.34 * fade;
        ctx.beginPath();
        ctx.moveTo(xe, yt);
        ctx.lineTo(xe, yb);
        ctx.stroke();
        // Franjas de peligro en la base de la columna.
        const hyCol = horizon + ((camH - 0.55) / z) * f;
        ctx.fillStyle = ORANGE_SOLID;
        ctx.globalAlpha = 0.28 * fade;
        ctx.fillRect(xa, hyCol, xb - xa, Math.max(1, yb - hyCol));
        const ly = horizon - ((4.8 - camH) / z) * f;
        const on = Math.sin(t * 2.4 + k * 1.7 + side) > 0.55 ? 1 : 0.22;
        const ls = Math.max(3, (9 / z) * scale * 3);
        ctx.globalAlpha = fade * on;
        ctx.drawImage(sprites.orange, xe - ls, ly - ls, ls * 2, ls * 2);
      }
    }
    ctx.globalAlpha = 1;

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
      const size = Math.max(0.8, (p.s * 2.6 * scale * 3) / p.z);
      const level = Math.min(7, Math.floor((a / 0.75) * 8));
      ctx.fillStyle = (p.warm ? WARM_PARTICLES : PALE_PARTICLES)[level];
      ctx.fillRect(x, y, size, size);
    }
  }

  // ---- Anillos orbitales ---------------------------------------------------------
  // Buffers para la proyección de un anillo (se comparten entre capas y pases).
  const osx = new Float64Array(SEG + 1);
  const osy = new Float64Array(SEG + 1);
  const ofr = new Uint8Array(SEG + 1);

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
    const cgy = Math.cos(gy);
    const sgy = Math.sin(gy);
    const cgx = Math.cos(gx);
    const sgx = Math.sin(gx);
    const spriteScale = unit / 520;

    for (const ring of rings) {
      const R = ring.r * unit;
      const spin = t * ring.speed * 0.35;
      const cSpin = Math.cos(spin);
      const sSpin = Math.sin(spin);

      // Matriz de proyección del anillo para este cuadro: transforma (cosθ, sinθ)
      // directamente en coordenadas 3D, sin trigonometría por punto.
      const ctxr = ring.ctxr;
      const stx = ring.stx;
      const ctz = ring.ctz;
      const stz = ring.stz;
      const ax = R * ctz * cgy;
      const bx = R * (-ctxr * stz * cgy + stx * sgy);
      const ay = R * (stz * cgx + ctz * sgy * sgx);
      const by = R * (ctxr * ctz * cgx - (ctxr * stz * sgy + stx * cgy) * sgx);
      const az = R * (stz * sgx - ctz * sgy * cgx);
      const bz = R * (ctxr * ctz * sgx + (ctxr * stz * sgy + stx * cgy) * cgx);

      // Proyecta el contorno una sola vez; las capas atrás/frente reutilizan el resultado.
      for (let i = 0; i <= SEG; i++) {
        const c0 = CIRCLE_COS[i];
        const s0 = CIRCLE_SIN[i];
        const c = c0 * cSpin - s0 * sSpin;
        const s = s0 * cSpin + c0 * sSpin;
        const x = c * ax + s * bx;
        const y = c * ay + s * by;
        const z = c * az + s * bz;
        const sc = F / (F + z);
        osx[i] = cx + x * sc;
        osy[i] = cy + y * sc;
        ofr[i] = z <= 0 ? 1 : 0;
      }

      // Trazo del anillo: segmentos agrupados por lado (detrás/delante).
      for (let li = 0; li < 2; li++) {
        const layer = li === 0 ? back : front;
        const isFront = li === 1;
        const c = layer.ctx;
        c.setLineDash(ring.dash ? DASH : NO_DASH);
        c.lineDashOffset = -t * 18;
        const passes = isFront ? 2 : 1;
        for (let pi = 0; pi < passes; pi++) {
          const wide = isFront && pi === 0;
          c.lineWidth = wide ? 5 : 1.2;
          c.strokeStyle = wide ? ring.styles.glow : isFront ? ring.styles.front : ring.styles.back;
          c.beginPath();
          let drawing = false;
          for (let i = 0; i <= SEG; i++) {
            const visible = isFront ? ofr[i] === 1 : ofr[i] === 0;
            if (visible) {
              if (drawing) c.lineTo(osx[i], osy[i]);
              else {
                c.moveTo(osx[i], osy[i]);
                drawing = true;
              }
            } else drawing = false;
          }
          c.stroke();
        }
      }

      // Marcas de dial sobre el anillo principal, agrupadas en un trazo por capa.
      if (ring.ticks) {
        const fc = front.ctx;
        const bc = back.ctx;
        fc.setLineDash(NO_DASH);
        bc.setLineDash(NO_DASH);
        fc.lineWidth = 1;
        bc.lineWidth = 1;
        fc.beginPath();
        bc.beginPath();
        let hasFront = false;
        let hasBack = false;
        for (let i = 0; i < TICKS; i++) {
          const c0 = TICK_COS[i];
          const s0 = TICK_SIN[i];
          const c = c0 * cSpin - s0 * sSpin;
          const s = s0 * cSpin + c0 * sSpin;
          const x = c * ax + s * bx;
          const y = c * ay + s * by;
          const z = c * az + s * bz;
          const isFront = z <= 0;
          const s1 = F / (F + z);
          const factor = (i & 3) === 0 ? 1.07 : 1.035;
          const zo = z * factor;
          const s2 = F / (F + zo);
          const x1 = cx + x * s1;
          const y1 = cy + y * s1;
          const x2 = cx + x * factor * s2;
          const y2 = cy + y * factor * s2;
          const target = isFront ? fc : bc;
          target.moveTo(x1, y1);
          target.lineTo(x2, y2);
          if (isFront) hasFront = true;
          else hasBack = true;
        }
        fc.strokeStyle = ring.styles.tickFront;
        if (hasFront) fc.stroke();
        bc.strokeStyle = ring.styles.tickBack;
        if (hasBack) bc.stroke();
      }

      // Nodos de datos con estela.
      const sprite = ring.rgb === ORANGE ? sprites.orange : ring.rgb === GREEN ? sprites.green : sprites.pale;
      const nodeSpin = t * ring.speed * 1.6;
      const trailDir = Math.sign(ring.speed);
      for (const n of ring.nodes) {
        for (let k = 2; k >= 0; k--) {
          const th = n + nodeSpin - k * 0.07 * trailDir;
          const c = Math.cos(th);
          const s = Math.sin(th);
          const x = c * ax + s * bx;
          const y = c * ay + s * by;
          const z = c * az + s * bz;
          const sc = F / (F + z);
          const isFront = z <= 0;
          const cNode = isFront ? front.ctx : back.ctx;
          const size = (k === 0 ? 20 : 12 - k * 2) * sc * spriteScale;
          cNode.globalAlpha = (k === 0 ? 1 : 0.38 - k * 0.12) * (isFront ? 1 : 0.4);
          cNode.drawImage(sprite, cx + x * sc - size, cy + y * sc - size, size * 2, size * 2);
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
  // Calidad adaptativa: si el equipo no llega a sostener los cuadros, baja la resolución
  // interna (y en última instancia los fps) en vez de trabar el scroll o los clics.
  const QUALITIES = [1, 0.75, 0.6, 0.5];
  // En táctiles se arranca directo en 0.75: la escena es ambiental y así el primer
  // cuadro ya cuesta bastante menos.
  let qualityIdx = light ? 1 : 0;
  let quality = QUALITIES[qualityIdx];
  const fitAll = () => surfaces.forEach((s) => fit(s, quality));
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
  };

  // La escena es un fondo ambiental: 30 fps alcanzan y ahorran la mayor parte del trabajo
  // (24 fps en táctiles). Si el equipo no sostiene ese ritmo, se reduce la resolución
  // interna y, como último recurso, se baja a ~20 fps.
  let minGap = light ? 42 : 32;
  let lastTick = 0;
  let gapAvg = 16.7;
  let ticks = 0;
  let slowChecks = 0;

  // Pausa por inactividad: tras 12 s sin interacción la escena baja a ~12 fps para no
  // gastar batería mientras se lee; cualquier puntero, tecla o scroll la reactiva.
  const IDLE_AFTER = 12000;
  const IDLE_GAP = 84;
  let lastInput = performance.now();
  const poke = () => { lastInput = performance.now(); };
  const INPUT_EVENTS = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;
  if (!reduce.matches) INPUT_EVENTS.forEach((ev) => addEventListener(ev, poke, { passive: true }));

  const downgrade = () => {
    if (qualityIdx < QUALITIES.length - 1) {
      qualityIdx++;
      quality = QUALITIES[qualityIdx];
      fitAll();
      last = 0;
    } else if (minGap < 50) {
      minGap = 50;
      last = 0;
    }
  };

  const loop = (now: number) => {
    if (!anchor.isConnected) {
      stop();
      return;
    }
    frame = requestAnimationFrame(loop);

    // La cadencia real de rAF delata cuadros lentos aunque el JS de dibujo sea corto
    // (el costo fuerte está en rasterizar los canvas).
    if (lastTick) gapAvg += (Math.min(now - lastTick, 300) - gapAvg) * 0.25;
    lastTick = now;
    slowChecks = gapAvg > 26 ? slowChecks + 1 : 0;
    if (++ticks >= 4 && slowChecks >= 2) {
      downgrade();
      gapAvg = 16.7;
      ticks = 0;
      slowChecks = 0;
    }

    const gap = now - lastInput > IDLE_AFTER ? Math.max(minGap, IDLE_GAP) : minGap;
    if (last && now - last < gap) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    t += dt;
    render(dt);
  };

  const start = () => {
    if (running || reduce.matches || !inView || document.hidden) return;
    running = true;
    last = 0;
    lastTick = 0;
    gapAvg = 16.7;
    ticks = 0;
    slowChecks = 0;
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
    INPUT_EVENTS.forEach((ev) => removeEventListener(ev, poke));
    if (stopActive === stop) stopActive = null;
  }
  stopActive = stop;

  fitAll();
  render(0);
  start();
}
