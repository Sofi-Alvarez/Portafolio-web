import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { trackEvent } from "../../utils/analytics";

/* Preferencias de accesibilidad de la persona: se guardan en el navegador y se aplican como
   clases en <html> (ver src/styles/index.css) y como tamaño base de letra (--font-size). */
export const TEXT_STEPS = [100, 112.5, 125, 150] as const;

export interface Prefs {
  textStep: number;   // índice en TEXT_STEPS
  font: boolean;      // fuente legible (Atkinson Hyperlegible)
  spacing: boolean;   // más espacio entre letras, palabras y líneas (WCAG 1.4.12)
  contrast: boolean;  // alto contraste (negro, blanco y amarillo)
  links: boolean;     // enlaces subrayados y resaltados
  cursor: boolean;    // cursor grande
  ruler: boolean;     // regla de lectura
  motion: boolean;    // sin movimiento (aunque el sistema no lo pida)
  desat: boolean;     // colores más suaves (lo activa el perfil Epilepsia)
}

const DEFAULTS: Prefs = {
  textStep: 0, font: false, spacing: false, contrast: false, links: false,
  cursor: false, ruler: false, motion: false, desat: false,
};
const KEY = "a11y-prefs";

/* Perfiles: conjuntos de ajustes. textStep es un mínimo; el resto se activa o desactiva junto */
export const PROFILES = {
  dislexia:   { textStep: 1, font: true, spacing: true },
  bajavision: { textStep: 2, contrast: true, links: true },
  tdah:       { ruler: true, motion: true },
  epilepsia:  { motion: true, desat: true },
} as const;
export type ProfileId = keyof typeof PROFILES;

type BoolKey = Exclude<keyof Prefs, "textStep">;

function load(): Prefs {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (raw && typeof raw === "object") {
      const step = Number(raw.textStep);
      const next: Prefs = { ...DEFAULTS, textStep: Number.isInteger(step) && step >= 0 && step < TEXT_STEPS.length ? step : 0 };
      (Object.keys(DEFAULTS) as (keyof Prefs)[]).forEach((k) => {
        if (k !== "textStep") (next as unknown as Record<string, unknown>)[k] = !!raw[k];
      });
      if (raw.underline) next.links = true; // preferencia de la versión anterior
      return next;
    }
  } catch { /* storage bloqueado o dato inválido: se usan los valores por defecto */ }
  return DEFAULTS;
}

function profileOn(p: Prefs, id: ProfileId) {
  return Object.entries(PROFILES[id]).every(([k, v]) =>
    k === "textStep" ? p.textStep >= (v as number) : p[k as BoolKey] === v,
  );
}

interface A11yContextType {
  prefs: Prefs;
  /** true si la persona lo pidió acá o en su sistema (prefers-reduced-motion) */
  reduceMotion: boolean;
  setPref: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void;
  isProfileOn: (id: ProfileId) => boolean;
  toggleProfile: (id: ProfileId) => void;
  reset: () => void;
  isDefault: boolean;
}

const A11yContext = createContext<A11yContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(load);
  const [systemReduce, setSystemReduce] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const on = () => setSystemReduce(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--font-size", `${TEXT_STEPS[prefs.textStep]}%`);
    root.classList.toggle("a11y-font", prefs.font);
    root.classList.toggle("a11y-spacing", prefs.spacing);
    root.classList.toggle("a11y-contrast", prefs.contrast);
    root.classList.toggle("a11y-links", prefs.links);
    root.classList.toggle("a11y-cursor", prefs.cursor);
    root.classList.toggle("a11y-reduce-motion", prefs.motion);
    root.classList.toggle("a11y-desat", prefs.desat);
    /* La fuente legible se descarga recién cuando se activa (autoalojada, sin terceros) */
    if (prefs.font) {
      import("@fontsource/atkinson-hyperlegible/latin-400.css");
      import("@fontsource/atkinson-hyperlegible/latin-700.css");
    }
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* sin storage: no se recuerda */ }
  }, [prefs]);

  const setPref = useCallback(<K extends keyof Prefs>(key: K, value: Prefs[K]) => {
    trackEvent("a11y_setting", { setting: key, value: String(value) });
    setPrefs((p) => ({ ...p, [key]: value }));
  }, []);

  const toggleProfile = useCallback((id: ProfileId) => {
    trackEvent("a11y_profile", { profile: id });
    setPrefs((p) => {
      const on = profileOn(p, id);
      const next = { ...p };
      Object.entries(PROFILES[id]).forEach(([k, v]) => {
        if (k === "textStep") next.textStep = on ? 0 : Math.max(p.textStep, v as number);
        else (next as unknown as Record<string, unknown>)[k] = on ? false : v;
      });
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    trackEvent("a11y_reset");
    setPrefs(DEFAULTS);
  }, []);

  const value = useMemo<A11yContextType>(() => ({
    prefs,
    reduceMotion: prefs.motion || systemReduce,
    setPref,
    isProfileOn: (id) => profileOn(prefs, id),
    toggleProfile,
    reset,
    isDefault: JSON.stringify(prefs) === JSON.stringify(DEFAULTS),
  }), [prefs, systemReduce, setPref, toggleProfile, reset]);

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useA11y() {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error("useA11y must be used within an AccessibilityProvider");
  return ctx;
}
