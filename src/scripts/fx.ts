// Efectos del cliente: idioma, apariciones, contadores, texto que se decodifica,
// inclinación 3D, barra de progreso, retícula del cursor, marco HUD y escena 3D.
// Todo es idempotente: se ejecuta al cargar el módulo y en cada astro:page-load.
import { initLanguage, t } from "./i18n";

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const pad = (n: number, len: number) => String(Math.max(0, Math.round(n))).padStart(len, "0");

// ---- Arranque ------------------------------------------------------------------
// Astro reemplaza los atributos de <html> en cada navegación: las banderas "una sola vez" viven acá.
let bootBound = false;
let reticleReady = false;
let clockReady = false;

function bindBoot() {
  if (bootBound || !root.classList.contains("is-boot")) return;
  bootBound = true;
  const skip = () => root.classList.add("boot-skip");
  document.querySelector(".boot")?.addEventListener("click", skip, { once: true });
  addEventListener("keydown", skip, { once: true });
  window.setTimeout(() => root.classList.remove("is-boot", "boot-skip"), 1100);
}

// ---- Texto que se decodifica (capa visual aparte: el texto real no cambia) ---------
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&<>/=+*";

function scramble(el: HTMLElement) {
  if (reduceMotion.matches || el.dataset.scrambled) return;
  const final = el.textContent ?? "";
  if (!final.trim()) return;
  el.dataset.scrambled = "1";
  const fx = document.createElement("span");
  fx.className = "scramble-fx";
  fx.setAttribute("aria-hidden", "true");
  fx.style.color = getComputedStyle(el).color;
  el.classList.add("is-scrambling");
  el.appendChild(fx);
  const t0 = performance.now();
  const dur = Math.min(1000, 320 + final.length * 30);
  const tick = (now: number) => {
    if (!fx.isConnected) {
      el.classList.remove("is-scrambling");
      return;
    }
    const p = Math.min(1, (now - t0) / dur);
    const solid = Math.floor(p * final.length);
    let out = "";
    for (let i = 0; i < final.length; i++) {
      const ch = final[i];
      out += i < solid || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    fx.textContent = out;
    if (p < 1) requestAnimationFrame(tick);
    else {
      fx.remove();
      el.classList.remove("is-scrambling");
    }
  };
  requestAnimationFrame(tick);
}

// ---- Contadores tipo panel LCD -------------------------------------------------------
function countUp(el: HTMLElement) {
  if (el.dataset.counted) return;
  el.dataset.counted = "1";
  const target = Number(el.dataset.count);
  const len = Number(el.dataset.pad ?? 0);
  if (!Number.isFinite(target)) return;
  if (reduceMotion.matches) {
    el.textContent = pad(target, len);
    return;
  }
  const t0 = performance.now();
  const dur = 700;
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / dur);
    const label = pad(target * (1 - Math.pow(1 - p, 3)), len);
    if (el.textContent !== label) el.textContent = label;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function activate(el: HTMLElement) {
  if (el.matches("[data-scramble]")) scramble(el);
  el.querySelectorAll<HTMLElement>("[data-scramble]").forEach(scramble);
  if (el.matches("[data-count]")) countUp(el);
  el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
}

// ---- Apariciones al hacer scroll -------------------------------------------------------
let revealIO: IntersectionObserver | null = null;

function bindReveal() {
  revealIO?.disconnect();
  const pending = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")];
  // Bloques que se activan sin depender del scroll (por ejemplo, el hero).
  document.querySelectorAll<HTMLElement>("[data-activate]").forEach(activate);
  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    pending.forEach((el) => {
      el.classList.add("is-in");
      activate(el);
    });
    return;
  }
  revealIO = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${Math.min(n, 6) * 85}ms`);
        n++;
        el.classList.add("is-in");
        activate(el);
        revealIO?.unobserve(el);
      }
    },
    // Umbral 0 con margen inferior: un bloque más alto que varias pantallas (relojes,
    // teléfonos apaisados) nunca llega a un porcentaje visible y quedaría oculto para siempre.
    { threshold: 0, rootMargin: "0px 0px -8% 0px" },
  );
  pending.forEach((el) => revealIO?.observe(el));
}

// ---- Animaciones en bucle solo mientras se ven -------------------------------------------
// Los bloques [data-live] (hero, monitor, panel de contacto, ficha del piloto) pausan sus
// animaciones decorativas fuera de pantalla: el navegador no trabaja de más durante el scroll.
let liveIO: IntersectionObserver | null = null;

function bindLive() {
  liveIO?.disconnect();
  if (!("IntersectionObserver" in window)) return;
  liveIO = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.classList.toggle("is-idle", !entry.isIntersecting);
    },
    { rootMargin: "120px 0px" },
  );
  document.querySelectorAll("[data-live]").forEach((el) => liveIO?.observe(el));
}

// ---- Loop de video de NODUS ----------------------------------------------------------------
// La imagen fija carga primero (es el LCP). El video sólo se descarga y reproduce si hay
// movimiento permitido, no se pidió ahorro de datos y el monitor está a la vista.
let loopIO: IntersectionObserver | null = null;

function bindLoop() {
  loopIO?.disconnect();
  const video = document.querySelector<HTMLVideoElement>("[data-loop]");
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!video || reduceMotion.matches || saveData || !("IntersectionObserver" in window)) return;
  video.addEventListener("playing", () => video.classList.add("is-on"), { once: true });
  loopIO = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  });
  loopIO.observe(video);
}

// ---- Visor 3D de NODUS (Three.js bajo demanda) --------------------------------------------
// Three.js y el modelo se descargan recién cuando alguien toca "INSPECCIONAR 3D".
let closeViewer: (() => void) | null = null;

function bindInspect() {
  closeViewer?.();
  const button = document.querySelector<HTMLButtonElement>("[data-inspect]");
  const host = document.querySelector<HTMLElement>("[data-viewer]");
  const unit = button?.closest<HTMLElement>(".unit");
  const video = document.querySelector<HTMLVideoElement>("[data-loop]");
  if (!button || !host || !unit) return;
  const label = button.querySelector<HTMLElement>(".unit__inspect-on");
  const idle = label?.textContent ?? "";
  let dispose: (() => void) | null = null;
  let busy = false;

  const flash = (es: string, key: string) => {
    if (!label) return;
    label.textContent = t(key) || es;
  };

  const close = () => {
    dispose?.();
    dispose = null;
    host.classList.remove("is-ready");
    unit.classList.remove("is-inspecting");
    button.setAttribute("aria-pressed", "false");
    removeEventListener("keydown", onKey);
    if (video?.classList.contains("is-on")) video.play().catch(() => {});
    closeViewer = null;
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") close();
  };

  const open = async () => {
    busy = true;
    button.dataset.state = "loading";
    flash("CARGANDO…", "home.inspect.loading");
    try {
      const { mountViewer } = await import("./nodus3d");
      dispose = await mountViewer(host, "/portfolio/models/nodus.glb", {
        reduceMotion: reduceMotion.matches,
        lowPower: matchMedia("(pointer: coarse)").matches,
      });
      unit.classList.add("is-inspecting");
      host.classList.add("is-ready");
      button.setAttribute("aria-pressed", "true");
      video?.pause();
      addEventListener("keydown", onKey);
      closeViewer = close;
      if (label) label.textContent = t("home.inspect") || idle;
    } catch (error) {
      // Sin WebGL o sin red: avisa y deja la animación como estaba.
      console.warn("NODUS 3D no disponible:", error);
      flash("3D NO DISPONIBLE", "home.inspect.error");
      setTimeout(() => label && (label.textContent = t("home.inspect") || idle), 2600);
    } finally {
      busy = false;
      delete button.dataset.state;
    }
  };

  button.addEventListener("click", () => {
    if (busy) return;
    if (dispose) close();
    else void open();
  });
}

// Al navegar a otra página, el visor se desarma y libera la placa de video.
document.addEventListener("astro:before-swap", () => closeViewer?.());

// ---- Inclinación 3D (tarjetas, foto, monitor) ------------------------------------------
function bindTilt() {
  if (!finePointer.matches || reduceMotion.matches) return;
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = "1";
    const max = Number(el.dataset.tilt) || 6;
    let frame = 0;
    el.addEventListener("pointermove", (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - 0.5;
        const y = (event.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
      });
    });
    el.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

// ---- Scroll: barra de progreso, estado de la cabina y regla del HUD ---------------------
let progressBar: HTMLElement | null = null;
let cockpit: HTMLElement | null = null;
let hudMarker: HTMLElement | null = null;
let scrollQueued = false;

function cacheScrollTargets() {
  progressBar = document.querySelector("[data-scroll-progress]");
  cockpit = document.querySelector("[data-cockpit]");
  hudMarker = document.querySelector("[data-hud-marker]");
}

function onScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    scrollQueued = false;
    const max = root.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
    cockpit?.classList.toggle("is-scrolled", scrollY > 8);
    if (hudMarker) {
      hudMarker.style.setProperty("--hud-p", p.toFixed(4));
      // Reescribir el mismo texto igual obliga a recalcular el layout: solo si cambia.
      const label = `${pad(p * 100, 3)}%`;
      if (hudMarker.textContent !== label) hudMarker.textContent = label;
    }
  });
}

addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll, { passive: true });

// ---- Retícula del cursor y coordenadas del HUD (una sola vez: son persistentes) ----------
function initReticle() {
  if (reticleReady || !finePointer.matches || reduceMotion.matches) return;
  const reticle = document.querySelector<HTMLElement>(".reticle");
  if (!reticle) return;
  reticleReady = true;
  const coords = document.querySelector<HTMLElement>("[data-hud-xy]");
  let x = 0;
  let y = 0;
  let tx = 0;
  let ty = 0;
  let shown = false;
  let frame = 0;
  const lockable = "a, button, [role='button'], input, textarea, select, label, summary, [data-lock]";

  const loop = () => {
    x += (tx - x) * 0.3;
    y += (ty - y) * 0.3;
    reticle.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    // Coordenadas del HUD: como mucho una vez por cuadro y solo si cambian.
    if (coords) {
      const label = `X ${pad(tx, 4)} · Y ${pad(ty, 4)}`;
      if (coords.textContent !== label) coords.textContent = label;
    }
    frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(loop) : 0;
  };

  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      tx = event.clientX;
      ty = event.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        reticle.classList.add("is-on");
      }
      const target = event.target as Element | null;
      reticle.classList.toggle("is-lock", !!target?.closest?.(lockable));
      if (!frame) frame = requestAnimationFrame(loop);
    },
    { passive: true },
  );
  document.addEventListener("mouseleave", () => {
    shown = false;
    reticle.classList.remove("is-on");
  });
  addEventListener("pointerdown", () => reticle.classList.add("is-down"), { passive: true });
  addEventListener("pointerup", () => reticle.classList.remove("is-down"), { passive: true });
}

function initClock() {
  if (clockReady) return;
  const clock = document.querySelector<HTMLElement>("[data-hud-clock]");
  if (!clock) return;
  clockReady = true;
  const t0 = Date.now();
  const two = (n: number) => String(Math.floor(n)).padStart(2, "0");
  window.setInterval(() => {
    const s = Math.floor((Date.now() - t0) / 1000);
    clock.textContent = `T+${two(s / 3600)}:${two((s % 3600) / 60)}:${two(s % 60)}`;
  }, 1000);
}

// ---- Acciones globales: volver arriba y copiar --------------------------------------------
document.addEventListener("click", async (event) => {
  const target = event.target as Element | null;
  if (!target) return;

  if (target.closest("[data-to-top]")) {
    scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
    return;
  }

  const copyBtn = target.closest<HTMLButtonElement>("[data-copy]");
  if (copyBtn) {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy ?? "");
      copyBtn.classList.add("is-done");
      const status = document.querySelector<HTMLElement>("[data-copy-status]");
      if (status) status.textContent = (status.dataset.doneKey && t(status.dataset.doneKey)) || status.dataset.done || "Copiado";
      window.setTimeout(() => {
        copyBtn.classList.remove("is-done");
        if (status) status.textContent = "";
      }, 1800);
    } catch {
      // Sin permiso para el portapapeles: el enlace mailto sigue disponible.
    }
  }
});

// ---- Escena 3D de la portada (se carga solo donde existe) ------------------------------------
function bindHangar() {
  if (!document.querySelector("[data-hangar], [data-orbit]")) return;
  import("./hangar").then((m) => m.mount()).catch(() => {});
}

// ---- Ciclo de vida -------------------------------------------------------------------------
function onPage() {
  initLanguage();
  bindBoot();
  cacheScrollTargets();
  onScroll();
  bindReveal();
  bindLive();
  bindLoop();
  bindInspect();
  bindTilt();
  initReticle();
  initClock();
  bindHangar();
}

onPage();
document.addEventListener("astro:page-load", onPage);
// Tras cada navegación del ClientRouter, el <html> nuevo no trae la clase del menú.
document.addEventListener("astro:after-swap", () => root.classList.remove("menu-open"));
