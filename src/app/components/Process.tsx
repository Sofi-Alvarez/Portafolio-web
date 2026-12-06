import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronDown, Pause, Play, RefreshCw, Sparkles, User } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useA11y } from "../contexts/AccessibilityContext";
import { starField } from "./Projects";

/* ══════════════════════════════════════════════════════════
   CÓMO ENCARO UN PROYECTO
   Siete etapas sobre un horizonte, con las vueltas de la iteración como arcos punteados.
   Es siempre el mismo proceso: los nombres de proyecto viven dentro de cada caso de estudio.
══════════════════════════════════════════════════════════ */
interface Stage {
  name: string;
  /** Qué trabajo se hace (tres referencias, separadas por coma). */
  sub: string;
  lede: string;
  decido: string;
  ia: string;
  /** Cuándo se vuelve a esta etapa. */
  back?: string;
  /** Etiqueta de la línea de vuelta (por defecto "Itero cuando"). */
  backLabel?: string;
}

const STAGES: Stage[] = [
  {
    name: "Discovery de negocio",
    sub: "Contexto, personas, criterio de éxito",
    lede: "Leo el brief y separo lo que ya está pedido de lo que falta definir. Antes de diseñar dejo escrito qué problema voy a resolver, para quién y qué tendría que pasar para decir que funcionó.",
    decido: "El problema, la persona y el criterio de éxito.",
    ia: "Ordena la documentación y arma el benchmark.",
  },
  {
    name: "Scope y PRD",
    sub: "MVP, recortes, prioridades",
    back: "un wireframe, un stakeholder o el testing muestran que algo no entra o sobra.",
    lede: "Decido qué entra en la primera versión y qué espera. Recortar con razones pesa más que sumar funciones.",
    decido: "Qué entra, qué queda para después y por qué.",
    ia: "Hace brainstorming y redacta un primer borrador del PRD.",
  },
  {
    name: "Research y validación",
    sub: "Entrevistas, hipótesis, patrones",
    back: "una decisión de alcance o de diseño necesita evidencia que todavía no tengo.",
    lede: "Pongo a prueba mi hipótesis con personas reales antes de dibujar. Si la evidencia la contradice, cambio la hipótesis.",
    decido: "Qué pregunto, qué conclusiones saco y qué cambia.",
    ia: "Revisa transcripciones y detecta patrones que después verifico.",
  },
  {
    name: "Prototype y Spec‑driven build",
    sub: "Spec, lotes, Figma y código",
    back: "el resultado no coincide con la spec, o la spec dejó huecos, como pantallas que no había considerado.",
    lede: "Antes del primer prompt escribo cada decisión sin ambigüedad. Después construimos en piezas chicas: revisar, probar, mejorar.",
    decido: "La especificación y el alcance de cada pieza.",
    ia: "Implementa y conecta Figma con el código por MCP.",
  },
  {
    name: "UAT y Design Critique",
    sub: "Fidelidad, estados, errores",
    backLabel: "Itero así",
    back: "según cómo salgan el UAT y la crítica de diseño, paso a la iteración y vuelvo a construir o a rediseñar.",
    lede: "Que algo funcione no quiere decir que esté bien. Reviso fidelidad al diseño, estados y errores.",
    decido: "Si cumple lo diseñado y qué se publica.",
    ia: "Corre las verificaciones y propone ajustes que reviso.",
  },
  {
    name: "Testing y métricas",
    sub: "Tareas, severidad, hallazgos",
    back: "un ajuste cambió un flujo que ya se había probado y hay que volver a medirlo con personas.",
    lede: "Pruebo con personas contra el criterio que definí al principio y ordeno los hallazgos por severidad.",
    decido: "Cómo interpreto los resultados.",
    ia: "Compara métricas entre rondas de testing.",
  },
  {
    name: "Iteración",
    sub: "Hallazgos, prioridades, roadmap",
    backLabel: "Itero así",
    back: "salgo hacia la etapa donde conviene corregir, de la 2 a la 6, y recorro de nuevo lo que haga falta.",
    lede: "Con los resultados decido qué se corrige ahora y qué pasa al roadmap. Cada hallazgo vuelve a la etapa donde conviene resolverlo.",
    decido: "Qué corrijo ahora, a qué etapa vuelvo y qué pasa al roadmap.",
    ia: "Ayuda a implementar los ajustes de cada vuelta.",
  },
];
const N = STAGES.length;
const LAST = N - 1;

/* ══════════════════════════════════════════════════════════
   GEOMETRÍA
══════════════════════════════════════════════════════════ */
interface V2 { x: number; y: number }
interface NodeG { x: number; y: number; r: number; n: V2 }
interface Geo {
  H: number;
  cw: number;
  nodes: NodeG[];
  main: string[];
  loops: string[];
  arrows: string[];
  circ: { cx: number; cy: number; R: number };
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const fx = (n: number) => Math.round(n * 10) / 10;
const P = (p: V2) => `${fx(p.x)} ${fx(p.y)}`;
const norm = (a: V2): V2 => { const l = Math.hypot(a.x, a.y) || 1; return { x: a.x / l, y: a.y / l }; };
const add = (a: V2, b: V2): V2 => ({ x: a.x + b.x, y: a.y + b.y });
const mul = (a: V2, k: number): V2 => ({ x: a.x * k, y: a.y * k });

const NODE_R = 15;
const LABEL_H = 70;
const TOP = 142;
/* Altura de las vueltas: la que llega más lejos va más arriba, así nunca se cruzan */
const LOOP = { h0: 40, hs: 24, tau: 58, p: 2.3 };

/* Todas las vueltas salen del mismo punto sobre la etapa 7 y siguen la curva del horizonte a distinta altura. */
function loopPaths(nodes: NodeG[]): { paths: string[]; arrows: string[] } {
  const M = 44;
  const cum = [0];
  for (let i = LAST; i > 0; i--) cum.push(cum[cum.length - 1] + Math.hypot(nodes[i - 1].x - nodes[i].x, nodes[i - 1].y - nodes[i].y));
  const at = (s: number) => {
    let k = 0;
    while (k < cum.length - 2 && s > cum[k + 1]) k++;
    const A = nodes[LAST - k], B = nodes[LAST - k - 1];
    const u = clamp((s - cum[k]) / (cum[k + 1] - cum[k]), 0, 1);
    return {
      pos: { x: A.x + (B.x - A.x) * u, y: A.y + (B.y - A.y) * u },
      n: norm({ x: A.n.x + (B.n.x - A.n.x) * u, y: A.n.y + (B.n.y - A.n.y) * u }),
    };
  };
  const paths: string[] = [];
  const arrows: string[] = [];
  for (let t = 1; t <= 5; t++) {
    const span = LAST - t;
    const st = cum[span];
    const H = LOOP.h0 + LOOP.hs * (span - 1);
    const d0 = nodes[LAST].r + 6;
    const dE = nodes[t].r + 8;
    const pts: V2[] = [];
    for (let i = 0; i <= M; i++) {
      const s = (st * i) / M;
      const q = at(s);
      const ramp = 1 - Math.exp(-s / LOOP.tau);
      const fall = 1 - Math.pow(s / st, LOOP.p);
      pts.push(add(q.pos, mul(q.n, d0 + (dE - d0) * (s / st) + H * ramp * fall)));
    }
    let d = `M${P(pts[0])}`;
    for (let i = 0; i < M; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(M, i + 2)];
      const c1 = add(p1, mul({ x: p2.x - p0.x, y: p2.y - p0.y }, 1 / 6));
      const c2 = add(p2, mul({ x: p3.x - p1.x, y: p3.y - p1.y }, -1 / 6));
      d += ` C${P(c1)} ${P(c2)} ${P(p2)}`;
      if (i === M - 1) {
        const dir = norm({ x: p2.x - c2.x, y: p2.y - c2.y });
        const nr = { x: -dir.y, y: dir.x };
        arrows.push(`M${P(add(add(p2, mul(dir, -7)), mul(nr, 4)))} L${P(p2)} L${P(add(add(p2, mul(dir, -7)), mul(nr, -4)))}`);
      }
    }
    paths.push(d);
  }
  return { paths, arrows };
}

/* Horizonte: las siete etapas sobre un arco convexo, como el borde de un planeta */
function geometry(W: number): Geo {
  const cw = clamp(Math.floor((W - 60) / 7) - 10, 96, 150);
  const step = (W - cw - 20) / 6;
  const half = step * 3;
  const sag = 62;
  const R = (half * half + sag * sag) / (2 * sag);
  const raw = Array.from({ length: N }, (_, i) => {
    const dx = (i - 3) * step;
    return { x: dx, y: R - Math.sqrt(R * R - dx * dx) };
  });
  const minY = Math.min(...raw.map((p) => p.y));
  const off = { x: W / 2, y: TOP - minY };
  const C = { x: off.x, y: R + off.y };
  const nodes: NodeG[] = raw.map((p) => {
    const q = add(p, off);
    return { x: q.x, y: q.y, r: NODE_R, n: norm({ x: q.x - C.x, y: q.y - C.y }) };
  });
  const main: string[] = [];
  for (let j = 0; j < LAST; j++) main.push(`M${P(nodes[j])} A${fx(R)} ${fx(R)} 0 0 1 ${P(nodes[j + 1])}`);
  const { paths, arrows } = loopPaths(nodes);
  const maxY = Math.max(...nodes.map((n) => n.y));
  return { H: maxY + LABEL_H + 34, cw, nodes, main, loops: paths, arrows, circ: { cx: C.x, cy: C.y, R } };
}

/* ══════════════════════════════════════════════════════════
   PALETA (sale de la identidad: teal, naranja y el violeta de la IA)
══════════════════════════════════════════════════════════ */
function palette(isDark: boolean) {
  return isDark
    ? {
        ink: "#F4FBFB", ink2: "#DCE6E6", teal: "#4ECFCF", orangeInk: "#FF9A33", solid: "#041010", sectionBg: "#041010",
        line: "rgba(78,207,207,0.5)", cardLine: "rgba(78,207,207,0.30)", beam: "#FF8300", loopBeam: "#4ECFCF",
        ai: "#b8a5ff", aiSoft: "rgba(184,165,255,0.18)", planetRgb: "78,207,207", planetA0: 0.05, planetA1: 0.24, starRgb: "255, 255, 255",
      }
    : {
        ink: "#0A1313", ink2: "#364646", teal: "#025959", orangeInk: "#B85200", solid: "#F6F9F9", sectionBg: "#E8EFEF",
        line: "rgba(2,89,89,0.40)", cardLine: "rgba(2,89,89,0.24)", beam: "#E67100", loopBeam: "#025959",
        ai: "#6d4fc2", aiSoft: "rgba(109,79,194,0.14)", planetRgb: "2,89,89", planetA0: 0.07, planetA1: 0.34, starRgb: "2, 89, 89",
      };
}
type Pal = ReturnType<typeof palette>;

const prefersReduced = () =>
  typeof window !== "undefined" &&
  (!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("a11y-reduce-motion"));
const easeInOutSine = (p: number) => -(Math.cos(Math.PI * p) - 1) / 2;

/* ══════════════════════════════════════════════════════════
   DETALLE DE LA ETAPA (panel opaco, "Yo y la IA en paralelo")
══════════════════════════════════════════════════════════ */
const ARROW_BTN =
  "w-10 h-10 shrink-0 rounded-full border-[1.5px] grid place-items-center p-0 transition-colors duration-200 " +
  "border-[#025959] text-[#025959] dark:border-[#4ECFCF] dark:text-[#4ECFCF] " +
  "[&:not([aria-disabled=true])]:hover:bg-[#025959] [&:not([aria-disabled=true])]:hover:text-white " +
  "dark:[&:not([aria-disabled=true])]:hover:bg-[#4ECFCF] dark:[&:not([aria-disabled=true])]:hover:text-[#041010] " +
  "aria-disabled:opacity-35 aria-disabled:cursor-default " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]";

function StageDetail({
  index, pal, onPrev, onNext, notchLeft,
}: { index: number; pal: Pal; onPrev: () => void; onNext: () => void; notchLeft: string }) {
  const s = STAGES[index];
  return (
    <div
      className="relative rounded-[20px] border p-5 sm:px-6 flex flex-col gap-3.5 bg-white dark:bg-[#101C1C]"
      style={{ color: pal.ink, borderColor: pal.cardLine }}
    >
      {/* Punta que apunta a la etapa activa (decorativa) */}
      <span
        aria-hidden="true"
        className="absolute -top-2 w-3.5 h-3.5 -ml-[7px] rotate-45 border-l border-t bg-white dark:bg-[#101C1C] transition-[left] duration-500 ease-out motion-reduce:transition-none"
        style={{ left: notchLeft, borderColor: pal.cardLine }}
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="block text-[11.5px] font-bold tracking-[0.14em] mb-0.5" style={{ color: pal.orangeInk }}>
            ETAPA {index + 1} DE {N}
          </span>
          <h3 className="text-2xl font-bold leading-tight m-0">{s.name}</h3>
        </div>
        <div className="flex gap-2 shrink-0" role="group" aria-label="Cambiar de etapa">
          <button
            type="button"
            onClick={onPrev}
            aria-disabled={index === 0}
            aria-label="Etapa anterior"
            className={ARROW_BTN}
          >
            <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" strokeWidth={2.4} />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-disabled={index === N - 1}
            aria-label="Etapa siguiente"
            className={ARROW_BTN}
          >
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" strokeWidth={2.4} />
          </button>
        </div>
      </div>
      <p className="m-0 max-w-[62ch]" style={{ color: pal.ink2 }}>{s.lede}</p>
      {s.back && (
        <p className="m-0 text-[13.5px] border-l-2 pl-2.5" style={{ color: pal.ink2, borderColor: pal.teal }}>
          <b style={{ color: pal.teal }}>{s.backLabel ?? "Itero cuando"}{s.backLabel ? ":" : ""}</b> {s.back}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border px-3 py-2.5 text-[13.5px]" style={{ borderColor: pal.cardLine }}>
          <small className="block text-[11px] tracking-[0.1em] uppercase font-bold mb-0.5" style={{ color: pal.teal }}>Lo decido yo</small>
          <span>{s.decido}</span>
        </div>
        <div
          className="rounded-xl border px-3 py-2.5 text-[13.5px]"
          style={{ borderColor: `color-mix(in srgb, ${pal.ai} 45%, transparent)`, background: pal.aiSoft }}
        >
          <small className="flex items-center gap-1 text-[11px] tracking-[0.1em] uppercase font-bold mb-0.5" style={{ color: pal.ai }}>
            <Sparkles className="w-[11px] h-[11px]" aria-hidden="true" fill="currentColor" /> La IA
          </small>
          <span>{s.ia}</span>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MÓVIL: línea de tiempo con tarjetas que se abren (una a la vez)
══════════════════════════════════════════════════════════ */
function MobileStages({ pal }: { pal: Pal }) {
  const [open, setOpen] = useState(0);
  const reduced = prefersReduced();
  return (
    <ol className="m-0 p-0 list-none flex flex-col">
      {STAGES.map((s, i) => {
        const on = open === i;
        const last = i === N - 1;
        return (
          <li key={s.name} className="relative pl-[46px] pb-2.5">
            {!last && (
              <span aria-hidden="true" className="absolute left-[14px] top-[38px] -bottom-0.5 border-l-2" style={{ borderColor: pal.line }} />
            )}
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 z-[1] w-[30px] h-[30px] rounded-full border-[1.5px] grid place-items-center text-[13px] font-bold tabular-nums"
              style={{
                borderColor: on ? "#FF8300" : pal.teal,
                background: on ? "#FF8300" : pal.sectionBg,
                color: on ? "#1b0f00" : pal.teal,
                transition: reduced ? "none" : "background-color .25s, color .25s, border-color .25s",
              }}
            >
              {i + 1}
            </span>
            <div
              className="overflow-hidden rounded-[22px] border bg-white dark:bg-[#101C1C]"
              style={{
                borderColor: on ? "#FF8300" : pal.cardLine,
                color: pal.ink,
                transition: reduced ? "none" : "border-color .25s",
              }}
            >
              <h3 className="m-0 text-base font-normal">
                <button
                  type="button"
                  id={`proc-h${i}`}
                  aria-expanded={on}
                  aria-controls={`proc-p${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="w-full flex items-center gap-3 text-left bg-transparent border-0 p-3.5"
                  style={{ color: "inherit" }}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15.5px] leading-tight font-semibold">{s.name}</span>
                    {/* El subtítulo se pliega al abrir la tarjeta: el detalle ya lo dice */}
                    <span
                      className="grid"
                      style={{
                        gridTemplateRows: on ? "0fr" : "1fr",
                        opacity: on ? 0 : 1,
                        transition: reduced ? "none" : "grid-template-rows .3s cubic-bezier(.22,1,.36,1), opacity .2s",
                      }}
                    >
                      <span className="block min-h-0 overflow-hidden">
                        <span className="block mt-0.5 text-[12.5px] leading-snug" style={{ color: pal.ink2 }}>{s.sub}</span>
                      </span>
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-5 h-5 shrink-0"
                    style={{ color: pal.teal, transform: on ? "rotate(180deg)" : "none", transition: reduced ? "none" : "transform .35s cubic-bezier(.22,1,.36,1)" }}
                  />
                </button>
              </h3>
              <div
                id={`proc-p${i}`}
                role="region"
                aria-labelledby={`proc-h${i}`}
                {...(on ? {} : ({ inert: "" } as Record<string, string>))}
                className="grid"
                style={{
                  gridTemplateRows: on ? "1fr" : "0fr",
                  transition: reduced ? "none" : "grid-template-rows .38s cubic-bezier(.22,1,.36,1)",
                }}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="px-3.5 pb-3.5 flex flex-col gap-3 text-sm">
                    <p className="m-0 text-base" style={{ color: pal.ink }}>{s.lede}</p>
                    {/* Tres filas con ícono: quién decide y cuándo se vuelve a la etapa */}
                    <div className="flex flex-col gap-3">
                      <div className="grid grid-cols-[26px_minmax(0,1fr)] gap-2.5 items-start">
                        <span className="grid place-items-center w-[26px] h-[26px] rounded-full" style={{ background: `color-mix(in srgb, ${pal.teal} 12%, transparent)`, color: pal.teal }}>
                          <User className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block text-[10.5px] tracking-[0.1em] uppercase font-bold mb-px" style={{ color: pal.teal }}>Lo decido yo</span>
                          <p className="m-0 text-[13.5px]" style={{ color: pal.ink }}>{s.decido}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-[26px_minmax(0,1fr)] gap-2.5 items-start">
                        <span className="grid place-items-center w-[26px] h-[26px] rounded-full" style={{ background: pal.aiSoft, color: pal.ai }}>
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" fill="currentColor" strokeWidth={0} />
                        </span>
                        <div>
                          <span className="block text-[10.5px] tracking-[0.1em] uppercase font-bold mb-px" style={{ color: pal.ai }}>La IA</span>
                          <p className="m-0 text-[13.5px]" style={{ color: pal.ink }}>{s.ia}</p>
                        </div>
                      </div>
                      {s.back && (
                        <div className="grid grid-cols-[26px_minmax(0,1fr)] gap-2.5 items-start">
                          <span className="grid place-items-center w-[26px] h-[26px] rounded-full" style={{ background: "color-mix(in srgb, #FF8300 16%, transparent)", color: pal.orangeInk }}>
                            <RefreshCw className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                          </span>
                          <div>
                            <span className="block text-[10.5px] tracking-[0.1em] uppercase font-bold mb-px" style={{ color: pal.orangeInk }}>{s.backLabel ?? "Itero cuando"}</span>
                            <p className="m-0 text-[13.5px]" style={{ color: pal.ink }}>{s.back}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ══════════════════════════════════════════════════════════
   SECCIÓN
══════════════════════════════════════════════════════════ */
export function Process() {
  const { isDark } = useTheme();
  const pal = palette(isDark);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  const sectionRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const baseRefs = useRef<(SVGPathElement | null)[]>([]);
  const tailRef = useRef<SVGPathElement>(null);
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(0);
  const { reduceMotion } = useA11y();
  const [paused, setPaused] = useState(prefersReduced);
  useEffect(() => { if (reduceMotion) setPaused(true); }, [reduceMotion]);
  const [visible, setVisible] = useState(false);
  const [hz, setHz] = useState<{ w: number; h: number; ox: number; oy: number } | null>(null);

  const mobile = width > 0 && typeof window !== "undefined" && window.innerWidth < 900;
  const geo = useMemo(() => (width > 0 ? geometry(width) : null), [width]);

  /* Ancho disponible para el recorrido y posición del recorrido dentro de la sección (para el fondo de horizonte) */
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const section = sectionRef.current;
    if (!wrap || !section) return;
    const measure = () => {
      setWidth(wrap.clientWidth);
      const stage = stageRef.current;
      if (stage) {
        const sr = section.getBoundingClientRect();
        const st = stage.getBoundingClientRect();
        setHz({ w: sr.width, h: sr.height, ox: st.left - sr.left, oy: st.top - sr.top });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(section);
    return () => ro.disconnect();
  }, [mobile, geo?.H]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Recorrido de luz: de la etapa 1 a la 7 y luego las cinco vueltas; se repite */
  const running = !paused && visible && !mobile && !!geo;
  useEffect(() => {
    const tail = tailRef.current;
    if (!running || !geo || !tail) { if (tail) tail.style.opacity = "0"; return; }
    const seq = [
      ...geo.main.map((d, i) => ({ kind: "main" as const, to: i + 1, dur: 560, d, el: baseRefs.current[i] })),
      ...geo.loops.map((d, j) => ({ kind: "loop" as const, to: j + 1, dur: 1000, d, el: baseRefs.current[LAST + j] })),
    ];
    let raf = 0;
    let idx = 0;
    let t0 = performance.now() + 220;
    let phase: "run" | "hold" = "run";
    let holdEnd = 0;
    const lights: number[] = [];
    const light = (i: number) => {
      const li = nodeRefs.current[i];
      if (!li) return;
      li.removeAttribute("data-lit");
      void li.offsetWidth;
      li.setAttribute("data-lit", "");
      lights.push(window.setTimeout(() => li.removeAttribute("data-lit"), 1150));
    };
    light(0);
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (phase === "hold") {
        tail.style.opacity = "0";
        if (now >= holdEnd) { idx = 0; t0 = now + 220; phase = "run"; light(0); }
        return;
      }
      const s = seq[idx];
      const p = (now - t0) / s.dur;
      if (p < 0) return;
      if (p >= 1) {
        light(s.to);
        idx++;
        tail.style.opacity = "0";
        if (idx >= seq.length) { phase = "hold"; holdEnd = now + 2400; return; }
        t0 = now + (seq[idx].kind === "loop" ? 200 : 100);
        return;
      }
      const L = 0.13;
      const h = easeInOutSine(p) * (1 + L);
      tail.setAttribute("d", s.d);
      tail.setAttribute("pathLength", "1");
      tail.setAttribute("stroke", s.kind === "main" ? pal.beam : pal.loopBeam);
      tail.style.filter = `drop-shadow(0 0 5px ${s.kind === "main" ? pal.beam : pal.loopBeam})`;
      tail.style.strokeDasharray = `${L} 2`;
      tail.style.strokeDashoffset = String(L - h);
      tail.style.opacity = "1";
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); lights.forEach(clearTimeout); };
  }, [running, geo, pal.beam, pal.loopBeam]);

  const hzFill = hz && geo && !mobile ? (() => {
    const cx = hz.ox + geo.circ.cx;
    const cy = hz.oy + geo.circ.cy;
    const top = cy - geo.circ.R;
    return { cx, cy, R: geo.circ.R, top };
  })() : null;

  const a1 = pal.planetA1;
  const a0 = pal.planetA0;

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-title"
      className="relative overflow-hidden py-16 md:py-24"
      style={{
        backgroundColor: pal.sectionBg,
        backgroundImage: mobile
          ? `linear-gradient(to bottom, ${pal.sectionBg} 35%, color-mix(in srgb, ${pal.teal} 30%, ${pal.sectionBg}))`
          : undefined,
      }}
    >
      <style>{`
        @keyframes procLit { 0% { box-shadow: 0 0 0 0 rgba(255,131,0,0.75); } 100% { box-shadow: 0 0 0 20px rgba(255,131,0,0); } }
        .proc-node[data-lit] .proc-dot { animation: procLit 1.1s ease-out; }
        .proc-dot { cursor: pointer; transition: scale .2s ease, box-shadow .3s, background-color .2s, border-color .2s, color .2s; }
        .proc-dot:hover { scale: 1.14; box-shadow: 0 0 0 6px color-mix(in srgb, #FF8300 35%, transparent), 0 6px 16px -4px rgba(0,0,0,.45); }
        .proc-dot:not([aria-current]):hover { background: var(--hv-bg) !important; color: var(--hv-fg) !important; border-color: #FF8300 !important; }
        .proc-node:hover .proc-label { text-decoration: underline; text-underline-offset: 3px; }
        .proc-node:hover .proc-dot:not([aria-current]) ~ .proc-label { color: var(--hv-bg) !important; }
        @media (prefers-reduced-motion: reduce) { .proc-dot { transition: none; } .proc-dot:hover { scale: 1; } }
      `}</style>

      {/* Fondo: el planeta bajo el horizonte se extiende a los lados y hacia abajo, hasta donde corta Sobre mí */}
      {hzFill && hz && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0"
          width={hz.w}
          height={hz.h}
          viewBox={`0 0 ${hz.w} ${hz.h}`}
        >
          <defs>
            <linearGradient id={`hzg${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1={hzFill.top} x2="0" y2={hz.h}>
              <stop offset="0" stopColor={`rgb(${pal.planetRgb})`} stopOpacity={a0} />
              <stop offset="0.55" stopColor={`rgb(${pal.planetRgb})`} stopOpacity={a0 + (a1 - a0) * 0.55} />
              <stop offset="1" stopColor={`rgb(${pal.planetRgb})`} stopOpacity={a1} />
            </linearGradient>
            <filter id={`hzb${uid}`} x="-5%" y="-30%" width="110%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
          </defs>
          <circle cx={hzFill.cx} cy={hzFill.cy} r={hzFill.R} fill="none" stroke={`rgba(${pal.planetRgb},${isDark ? 0.3 : 0.28})`} strokeWidth="18" filter={`url(#hzb${uid})`} />
          <circle cx={hzFill.cx} cy={hzFill.cy} r={hzFill.R} fill={`url(#hzg${uid})`} />
        </svg>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: starField(pal.starRgb), opacity: 0.9 }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 id="process-title" className="text-4xl lg:text-5xl font-bold text-[#0A1313] dark:text-white">
            Cómo encaro un proyecto
          </h2>
          <p className="mt-3 mx-auto max-w-[40rem] text-lg lg:text-xl" style={{ color: pal.ink2 }}>
            Negocio, producto e IA: dónde decido yo y dónde acelera la IA.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col gap-6">
          <div ref={wrapRef} className="relative min-w-0">
            {mobile ? (
              /* Pantallas angostas: línea de tiempo con tarjetas que se abren */
              <MobileStages pal={pal} />
            ) : (
              geo && (
                <div ref={stageRef} className="relative w-full" style={{ height: geo.H }}>
                  <svg aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible" width={width} height={geo.H} viewBox={`0 0 ${width} ${geo.H}`}>
                    {geo.main.map((d, i) => (
                      <path key={`m${i}`} ref={(el) => { baseRefs.current[i] = el; }} d={d} fill="none" stroke={pal.line} strokeWidth="1.5" strokeLinecap="round" />
                    ))}
                    {geo.loops.map((d, j) => (
                      <g key={`l${j}`}>
                        <path ref={(el) => { baseRefs.current[LAST + j] = el; }} d={d} fill="none" stroke={pal.teal} strokeWidth="1.7" strokeDasharray="1 7" strokeLinecap="round" opacity="0.9" />
                        <path d={geo.arrows[j]} fill="none" stroke={pal.teal} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
                      </g>
                    ))}
                    <path ref={tailRef} fill="none" strokeWidth="2.6" strokeLinecap="round" opacity="0" />
                  </svg>
                  <ol className="m-0 p-0 list-none" aria-label="Etapas del proceso">
                    {geo.nodes.map((nd, i) => {
                      const on = active === i;
                      return (
                        <li
                          key={STAGES[i].name}
                          ref={(el) => { nodeRefs.current[i] = el; }}
                          className="proc-node absolute w-0 h-0"
                          style={{ left: nd.x, top: nd.y, ["--hv-bg" as string]: pal.teal }}
                        >
                          <button
                            type="button"
                            onClick={() => setActive(i)}
                            aria-current={on ? "step" : undefined}
                            tabIndex={-1} /* con Tab se navega solo con las flechas de la tarjeta */
                            aria-label={`Etapa ${i + 1}: ${STAGES[i].name}`}
                            className="proc-dot absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 grid place-items-center text-[14px] font-bold tabular-nums p-0 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.35)] transition-[box-shadow,background-color,border-color,color] duration-300 "
                            style={{
                              width: nd.r * 2 + 8,
                              height: nd.r * 2 + 8,
                              borderColor: on ? "#FF8300" : pal.teal,
                              background: on ? "#FF8300" : pal.solid,
                              color: on ? "#1b0f00" : pal.teal,
                              ["--hv-bg" as string]: pal.teal,
                              ["--hv-fg" as string]: pal.solid,
                            }}
                          >
                            {i + 1}
                          </button>
                          <span
                            aria-hidden="true"
                            onClick={() => setActive(i)}
                            className="proc-label absolute left-1/2 -translate-x-1/2 text-center cursor-pointer text-[12.5px] leading-[1.22] font-semibold"
                            style={{ width: geo.cw, top: nd.r + 16, color: on ? pal.orangeInk : pal.ink }}
                          >
                            {STAGES[i].name}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )
            )}
          </div>

          {!mobile && (
            <>
            {/* Aviso corto al cambiar de etapa; el detalle se lee al seguir avanzando por la tarjeta */}
            <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
              {`Etapa ${active + 1} de ${N}: ${STAGES[active].name}`}
            </p>
            <div role="region" aria-label="Detalle de la etapa">
              <StageDetail
                index={active}
                pal={pal}
                onPrev={() => setActive((a) => Math.max(0, a - 1))}
                onNext={() => setActive((a) => Math.min(N - 1, a + 1))}
                notchLeft={geo ? `clamp(32px, ${(geo.nodes[active].x / width) * 100}%, calc(100% - 32px))` : "50%"}
              />
            </div>
            </>
          )}
        </div>
      </div>

      {/* Control de pausa del recorrido (WCAG 2.2.2) */}
      {!mobile && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Reanudar animación del recorrido" : "Pausar animación del recorrido"}
          className="absolute bottom-5 right-5 z-20 w-11 h-11 rounded-full grid place-items-center border backdrop-blur-sm bg-white/80 dark:bg-gray-900/70 border-[#025959]/25 dark:border-[#4ECFCF]/30 text-[#025959] dark:text-[#4ECFCF]"
        >
          {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}
