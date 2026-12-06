import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";

/* Preferencias de accesibilidad de la persona: se guardan en el navegador y se aplican como
   clases en <html> (ver src/styles/index.css) y como tamaño base de letra (--font-size). */
export const TEXT_STEPS = [100, 112.5, 125, 150] as const;

interface Prefs {
  textStep: number;      // índice en TEXT_STEPS
  contrast: boolean;     // más contraste
  motion: boolean;       // reducir movimiento (aunque el sistema no lo pida)
  underline: boolean;    // subrayar todos los enlaces
  spacing: boolean;      // más espacio entre letras, palabras y líneas (WCAG 1.4.12)
}

const DEFAULTS: Prefs = { textStep: 0, contrast: false, motion: false, underline: false, spacing: false };
const KEY = "a11y-prefs";

function load(): Prefs {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (raw && typeof raw === "object") {
      const step = Number(raw.textStep);
      return {
        textStep: Number.isInteger(step) && step >= 0 && step < TEXT_STEPS.length ? step : 0,
        contrast: !!raw.contrast, motion: !!raw.motion, underline: !!raw.underline, spacing: !!raw.spacing,
      };
    }
  } catch { /* storage bloqueado o dato inválido: se usan los valores por defecto */ }
  return DEFAULTS;
}

interface A11yContextType {
  prefs: Prefs;
  /** true si la persona lo pidió acá o en su sistema (prefers-reduced-motion) */
  reduceMotion: boolean;
  setPref: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void;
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
    root.classList.toggle("a11y-contrast", prefs.contrast);
    root.classList.toggle("a11y-reduce-motion", prefs.motion);
    root.classList.toggle("a11y-underline", prefs.underline);
    root.classList.toggle("a11y-spacing", prefs.spacing);
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* sin storage: no se recuerda */ }
  }, [prefs]);

  const setPref = useCallback(<K extends keyof Prefs>(key: K, value: Prefs[K]) => {
    setPrefs((p) => ({ ...p, [key]: value }));
  }, []);
  const reset = useCallback(() => setPrefs(DEFAULTS), []);

  const value = useMemo<A11yContextType>(() => ({
    prefs,
    reduceMotion: prefs.motion || systemReduce,
    setPref,
    reset,
    isDefault: JSON.stringify(prefs) === JSON.stringify(DEFAULTS),
  }), [prefs, systemReduce, setPref, reset]);

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useA11y() {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error("useA11y must be used within an AccessibilityProvider");
  return ctx;
}
