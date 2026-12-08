import { useSyncExternalStore } from "react";

/* Fondos de sección que se están probando en el preview (Recomendaciones y Contacto).
   Salen del combinador de fondos: dos nebulosas, invertidas, degradé vertical (+ liso y horizonte). */
export type BgVariant = "liso" | "nebulosas" | "invertidas" | "vertical" | "horizonte";
export type SectionKey = "recs" | "contact";
type State = Record<SectionKey, { bg: BgVariant; sep: boolean }>;

export const BG_LABELS: Record<BgVariant, string> = {
  liso: "Liso",
  nebulosas: "Dos nebulosas",
  invertidas: "Invertidas",
  vertical: "Degradé vertical",
  horizonte: "Horizonte",
};

const DEFAULTS: State = {
  recs: { bg: "nebulosas", sep: true },
  contact: { bg: "invertidas", sep: true },
};
const KEY = "section-bg";

function load(): State {
  try {
    const x = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (x?.recs && x?.contact) return x;
  } catch { /* sin storage */ }
  return DEFAULTS;
}
let state: State = typeof window === "undefined" ? DEFAULTS : load();
const subs = new Set<() => void>();
export function setSectionBg(k: SectionKey, patch: Partial<State[SectionKey]>) {
  state = { ...state, [k]: { ...state[k], ...patch } };
  try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch { /* */ }
  subs.forEach((f) => f());
}
export function useSectionBg(k: SectionKey) {
  return useSyncExternalStore(
    (f) => { subs.add(f); return () => { subs.delete(f); }; },
    () => state[k],
    () => DEFAULTS[k],
  );
}

const TEAL = (d: boolean) => (d ? "78,207,207" : "2,89,89");
const ORANGE = "255,131,0";

function gradient(bg: BgVariant, d: boolean): string | undefined {
  const t = (a: number) => `rgba(${TEAL(d)},${(a * (d ? 1 : 1.15)).toFixed(3)})`;
  const o = (a: number) => `rgba(${ORANGE},${(a * (d ? 0.8 : 1)).toFixed(3)})`;
  const rg = (x: number, y: number, c: string) => `radial-gradient(62% 52% at ${x}% ${y}%, ${c}, transparent 72%)`;
  if (bg === "nebulosas") return [rg(6, 8, t(0.3)), rg(94, 94, o(0.3))].join(",");
  if (bg === "invertidas") return [rg(6, 8, o(0.3)), rg(94, 94, t(0.3))].join(",");
  if (bg === "vertical") return `linear-gradient(to bottom, ${t(0.2)} 0%, transparent 42%, transparent 62%, ${o(0.2)} 100%)`;
  return undefined;
}

/* Capa de fondo + separador (línea degradé de teal a naranja) para el borde superior de la sección */
export function SectionBg({ k, isDark }: { k: SectionKey; isDark: boolean }) {
  const { bg, sep } = useSectionBg(k);
  const g = gradient(bg, isDark);
  const rgb = TEAL(isDark);
  return (
    <>
      {g && <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: g }} />}
      {bg === "horizonte" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-620px] h-[700px] w-[190%] rounded-[50%]"
          style={{
            background: `radial-gradient(closest-side, rgba(${rgb},.30), rgba(${rgb},.10) 72%, transparent)`,
            borderTop: `2px solid rgba(${rgb},${isDark ? 0.55 : 0.45})`,
            boxShadow: `0 -10px 50px rgba(${rgb},.25)`,
          }}
        />
      )}
      {sep && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: "linear-gradient(90deg, #025959, #4ECFCF 45%, #FF8300)" }}
        />
      )}
    </>
  );
}
