import { useEffect, useRef, type RefObject } from "react";

/* ══════════════════════════════════════════════════════════
   STAR TREK — fondo del hero
   · Estrellas que nacen en los bordes y viajan hacia el centro del anillo.
   · Dos anillos de velos translúcidos (naranja y teal) que ondulan solos.
   · El cursor estira el anillo y mueve el punto de llegada de las estrellas;
     mantener presionado acelera las estrellas.
   · Se detiene cuando está pausado, cuando sale de pantalla, y no corre
     si la persona pidió reducir el movimiento (el padre arranca en pausa).
   · Tema claro: dibujo normal sobre papel gris frío.
     Tema oscuro: los velos se suman (efecto de luz) sobre casi negro.
══════════════════════════════════════════════════════════ */

/* focusRef: el bloque de contenido del hero. Los velos se centran en él y su alto
   queda un 15 % por encima de su primer renglón y un 15 % por debajo de su último.
   En mobile además se estira en horizontal para ocupar todo el ancho de la página. */
/* veils=false: solo estrellas, sin los velos ondulantes (Contacto) */
/* drop=true: las estrellas convergen al chevron de scroll (abajo al centro) y el velo se alarga hacia abajo, en forma de lágrima, para invitar a seguir bajando */
type Props = { isDark: boolean; paused: boolean; focusRef?: RefObject<HTMLElement | null>; veils?: boolean; drop?: boolean };

/* Extensión vertical media (en unidades U) de los dos anillos, medida sobre sus ondas */
const RING_HALF_HEIGHT = 0.41;
const RING_MARGIN = 0.15;

/* [ondas, amplitud, velocidad, fase, desfase por velo] */
const HM = [
  [2, 0.044, 0.55, 0, 0.045],
  [3, 0.032, -0.8, 1.3, -0.06],
  [5, 0.0176, 1.05, 2.2, 0.09],
  [7, 0.0096, -1.4, 0.6, 0.12],
] as const;

const GROUPS = [
  { ph: 0, R: 0.27, dark: { c: "#FF8300", f: "255,131,0" }, light: { c: "#E67100", f: "255,131,0" } },
  { ph: 2.4, R: 0.25, dark: { c: "#4ECFCF", f: "78,207,207" }, light: { c: "#025959", f: "2,89,89" } },
];
const STARS_DARK = ["#FFFFFF", "#FFFFFF", "#CFF8F8", "#4ECFCF", "#FF8300"];
const STARS_LIGHT = ["#0A1313", "#0A1313", "#025959", "#E86F00"];
const TAU = Math.PI * 2;

/* Forma de lágrima: redonda arriba y alargada hacia abajo (th = ángulo en canvas, +y hacia abajo) */
const DROP_ROUND = 0.8, DROP_STRETCH = 0.5, DROP_NORM = 0.93;
function dropShape(th: number) {
  const x = ((((th + Math.PI / 2 + Math.PI / 3) % (TAU / 3)) + TAU / 3) % (TAU / 3)) - Math.PI / 3;
  const r = ((1 - DROP_ROUND) * 0.62 / Math.cos(x) + DROP_ROUND) / DROP_NORM;
  return r * (1 + DROP_STRETCH * Math.pow(Math.max(0, Math.sin(th)), 3));
}

type Star = { a: number; m: number; d: number; b: number; ci: number; tw: number; ts: number };

function wrap(a: number) {
  while (a > Math.PI) a -= TAU;
  while (a < -Math.PI) a += TAU;
  return a;
}

export function StarTrekBackground({ isDark, paused, focusRef, veils = true, drop = false }: Props) {
  const veilsRef = useRef(veils);
  veilsRef.current = veils;
  const dropRef = useRef(drop);
  dropRef.current = drop;
  const ref = useRef<HTMLCanvasElement>(null);
  const live = useRef({ dark: isDark, paused, redraw: () => {}, sync: () => {} });
  live.current.dark = isDark;
  live.current.paused = paused;

  useEffect(() => { live.current.redraw(); }, [isDark]);
  useEffect(() => { live.current.sync(); }, [paused]);

  useEffect(() => {
    const cv = ref.current;
    const host = cv?.parentElement;
    const g = cv?.getContext("2d");
    if (!cv || !host || !g) return;

    let W = 0, H = 0, CX = 0, CY = 0, U = 0, SX = 1, AX = 0, AY = 0;
    let shields: { x: number; y: number; w: number; h: number }[] = [];
    let shieldTimer = 0;
    let stars: Star[] = [];
    let mx = 0, my = 0, tx = 0, ty = 0, inside = false, pw = 0, hold = false;
    let vx = 0, vy = 0, tvx = 0, tvy = 0, boost = 0, t = 0;
    let on = false, vis = false, raf = 0;

    function edge(a: number) {
      if (dropRef.current) return Math.hypot(W, H) * 0.6;
      const dx = Math.cos(a), dy = Math.sin(a);
      const tX = dx > 0 ? (W - CX) / dx : dx < 0 ? -CX / dx : 1e9;
      const tY = dy > 0 ? (H - CY) / dy : dy < 0 ? -CY / dy : 1e9;
      return Math.min(tX, tY);
    }
    function spawn(s: Star, anywhere: boolean) {
      s.a = Math.random() * TAU;
      s.m = edge(s.a);
      s.d = s.m * (anywhere ? 0.04 + Math.random() * 0.96 : 1 + Math.random() * 0.04);
      s.b = 0.8 + Math.random() * 1.7;
      s.ci = Math.floor(Math.random() * 5);
      s.tw = Math.random() * 6.28;
      s.ts = 0.6 + Math.random() * 1.4;
    }
    function build() {
      const r = host!.getBoundingClientRect();
      W = r.width; H = r.height;
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv!.width = W * dpr; cv!.height = H * dpr;
      g!.setTransform(dpr, 0, 0, dpr, 0, 0);
      CX = W / 2; CY = H / 2;
      U = W < 820 ? W * 1.25 : Math.min(W * 0.48, H * 1.08);
      SX = 1;
      const focus = focusRef?.current;
      if (focus && focus.offsetHeight) {
        /* Posición del foco respecto del host, sumando offsetTop de toda la cadena (no depende de transforms ni de qué ancestro es offsetParent) */
        let top = 0;
        for (let el: HTMLElement | null = focus; el && el !== host; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
        CY = top + focus.offsetHeight / 2;
        U = (focus.offsetHeight * (1 + 2 * RING_MARGIN)) / (2 * RING_HALF_HEIGHT);
        /* Mobile: el anillo se estira (óvalo) hasta ocupar todo el ancho */
        if (W < 820) SX = W / (2 * RING_HALF_HEIGHT * U);
      }
      /* punto al que convergen las estrellas: el centro, o el chevron de scroll (bottom-8 + mitad de su alto, 32 px) */
      AX = CX; AY = CY;
      if (dropRef.current) { AX = W / 2; AY = H - 48; }
      tx = mx = CX; ty = my = CY;
      const n = Math.max(130, Math.min(340, Math.round((W * H) / 3200)));
      stars = Array.from({ length: n }, () => { const s = {} as Star; spawn(s, true); return s; });
      measureShields();
      draw();
      /* las animaciones de entrada del texto terminan después: medir de nuevo */
      window.clearTimeout(shieldTimer);
      shieldTimer = window.setTimeout(() => { measureShields(); draw(); }, 1700);
    }

    /* Zonas de texto ([data-veil-shield]): ahí estrellas y velos se atenúan para no restar contraste */
    function measureShields() {
      shields = [];
      const focus = focusRef?.current;
      if (!focus) return;
      const hr = host!.getBoundingClientRect();
      focus.querySelectorAll<HTMLElement>("[data-veil-shield]").forEach((el) => {
        const rg = document.createRange();
        rg.selectNodeContents(el);
        const r = rg.getBoundingClientRect();
        if (r.width) shields.push({ x: r.left - hr.left, y: r.top - hr.top, w: r.width, h: r.height });
      });
    }
    function drawShields() {
      if (!shields.length) return;
      const keep = live.current.dark ? 0.8 : 0.7; /* fracción que sobrevive en el centro de la zona (atenúa 20 % oscuro, 30 % claro) */
      const steps = 5, a = 1 - Math.pow(keep, 1 / steps);
      g!.globalCompositeOperation = "destination-out";
      g!.fillStyle = `rgba(0,0,0,${a})`;
      for (const s of shields) {
        for (let i = 0; i < steps; i++) {
          const grow = 14 + (steps - 1 - i) * 7;
          g!.beginPath();
          g!.roundRect(s.x - grow, s.y - grow * 0.7, s.w + grow * 2, s.h + grow * 1.4, 22);
          g!.fill();
        }
      }
      g!.globalCompositeOperation = "source-over";
    }

    function drawStars() {
      const dark = live.current.dark, pal = dark ? STARS_DARK : STARS_LIGHT;
      const cx = AX + vx, cy = AY + vy;
      for (const s of stars) {
        const k = s.d / s.m;
        g!.globalAlpha = Math.min(1, k * 2.4) * (0.55 + 0.45 * Math.sin(t * s.ts + s.tw)) * (dark ? 1 : 1);
        g!.fillStyle = pal[s.ci % pal.length];
        g!.beginPath();
        g!.arc(cx + Math.cos(s.a) * s.d, cy + Math.sin(s.a) * s.d, s.b * (dark ? 1 : 1.25) * (0.25 + 0.75 * k), 0, TAU);
        g!.fill();
      }
      g!.globalAlpha = 1;
    }

    function drawVeils() {
      const dark = live.current.dark;
      const ca = Math.atan2(my - CY, mx - CX), cd = Math.hypot(mx - CX, my - CY), N = 130;
      g!.globalCompositeOperation = dark ? "lighter" : "source-over";
      g!.lineJoin = "round";
      for (const gr of GROUPS) {
        const col = dark ? gr.dark : gr.light;
        const rBase = U * gr.R;
        const near = Math.exp(-Math.pow((cd - rBase) / (U * 0.32), 2)) * pw;
        const pull = Math.max(-0.2, Math.min(0.2, (cd - rBase) / U));
        for (let k = 0; k < 10; k++) {
          const f = k / 10;
          const ox: number[] = [], oy: number[] = [], ix: number[] = [], iy: number[] = [];
          for (let i = 0; i <= N; i++) {
            const th = (i / N) * TAU;
            const ga = Math.exp(-Math.pow(wrap(th - ca), 2) / 0.3) * near;
            let s = 0;
            for (const h of HM) s += h[1] * (0.45 + f) * (1 + 2.08 * ga) * Math.sin(h[0] * th + h[3] + gr.ph + t * h[2] + k * h[4] * 3);
            s += pull * ga * 0.8 * (0.55 + f * 0.7) * (1 + 0.28 * Math.sin(t * 4 - k * 0.22));
            const rc = U * ((gr.R + f * 0.07) * (dropRef.current ? dropShape(th) : 1) + s);
            const wd = U * (0.01 + 0.03 * (0.5 + 0.5 * Math.sin(2 * th + t * 0.5 + k * 0.7 + gr.ph))) * (1 + 0.96 * ga);
            const c = Math.cos(th), sn = Math.sin(th);
            ox.push(CX + c * (rc + wd) * SX); oy.push(CY + sn * (rc + wd));
            ix.push(CX + c * (rc - wd) * SX); iy.push(CY + sn * (rc - wd));
          }
          g!.beginPath();
          g!.moveTo(ox[0], oy[0]);
          for (let i = 1; i <= N; i++) g!.lineTo(ox[i], oy[i]);
          g!.closePath();
          g!.moveTo(ix[0], iy[0]);
          for (let i = N - 1; i >= 0; i--) g!.lineTo(ix[i], iy[i]);
          g!.closePath();
          g!.globalAlpha = 1;
          g!.fillStyle = `rgba(${col.f},${dark ? 0.06 : 0.1})`;
          g!.fill("evenodd");
          g!.globalAlpha = (dark ? 0.17 : 0.3) + (dark ? 0.16 : 0.22) * (1 - Math.abs(f - 0.5) * 1.6);
          g!.strokeStyle = col.c;
          g!.lineWidth = 1;
          g!.stroke();
        }
      }
      g!.globalAlpha = 1;
      g!.globalCompositeOperation = "source-over";
    }

    function draw() {
      if (!W) return;
      g!.clearRect(0, 0, W, H);
      drawStars();
      if (veilsRef.current) drawVeils();
      drawShields();
    }

    function frame() {
      t += 0.012;
      mx += (tx - mx) * 0.048; my += (ty - my) * 0.048;
      pw += ((inside ? 1 : 0) - pw) * 0.032;
      boost += ((hold ? 1 : 0) - boost) * 0.05;
      vx += (tvx - vx) * 0.04; vy += (tvy - vy) * 0.04;
      const f = 0.0017 * (1 + boost * 4);
      for (const s of stars) {
        s.d -= s.d * f + s.m * 0.00024 * (1 + boost * 3);
        if (s.d < s.m * 0.02) spawn(s, false);
      }
      draw();
      if (on) raf = requestAnimationFrame(frame);
    }

    function sync() {
      const want = !live.current.paused && vis;
      if (want && !on) { on = true; raf = requestAnimationFrame(frame); }
      else if (!want && on) { on = false; cancelAnimationFrame(raf); }
    }
    live.current.redraw = draw;
    live.current.sync = sync;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      inside = true; tx = e.clientX - r.left; ty = e.clientY - r.top;
      tvx = (tx / W - 0.5) * W * 0.064; tvy = (ty / H - 0.5) * H * 0.064;
    };
    const onLeave = () => { inside = false; tvx = tvy = 0; hold = false; };
    const onDown = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest("a,button")) hold = true; };
    const onUp = () => { hold = false; };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    const ro = new ResizeObserver(build);
    ro.observe(host);
    if (focusRef?.current) ro.observe(focusRef.current);
    const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; sync(); });
    io.observe(host);
    build();
    document.fonts?.ready.then(() => { measureShields(); draw(); });

    return () => {
      window.clearTimeout(shieldTimer);
      on = false; cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      ro.disconnect(); io.disconnect();
      live.current.redraw = () => {}; live.current.sync = () => {};
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
