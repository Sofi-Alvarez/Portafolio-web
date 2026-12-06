import { useEffect, useId, useRef, useState } from "react";
import { Accessibility, Minus, Plus, RotateCcw, X } from "lucide-react";
import { TEXT_STEPS, useA11y } from "../contexts/AccessibilityContext";
import { useTheme } from "../contexts/ThemeContext";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]";

/* Interruptor accesible: botón con role="switch" y estado visible (no solo color) */
function Switch({
  label, hint, checked, onChange,
}: { label: string; hint: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-full min-h-11 flex items-center justify-between gap-4 rounded-xl px-3 py-2 text-left hover:bg-[#025959]/8 dark:hover:bg-white/10 transition-colors ${FOCUS}`}
    >
      <span className="flex flex-col">
        <span className="font-semibold text-[#0A1313] dark:text-white">{label}</span>
        <span className="text-sm text-[#364646] dark:text-[#DCE6E6]">{hint}</span>
      </span>
      <span
        aria-hidden="true"
        className={`relative shrink-0 w-12 h-7 rounded-full border-2 transition-colors ${
          checked ? "bg-[#025959] border-[#025959] dark:bg-[#4ECFCF] dark:border-[#4ECFCF]" : "bg-transparent border-[#4D6060] dark:border-[#A9BDBD]"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-transform ${
            checked ? "translate-x-5 bg-white dark:bg-[#0A1313]" : "bg-[#4D6060] dark:bg-[#A9BDBD]"
          }`}
        />
      </span>
    </button>
  );
}

/* Botón flotante que abre un panel con ajustes de accesibilidad.
   Panel no modal: se cierra con Escape, con el botón de cerrar o al hacer clic afuera. */
export function AccessibilityToolbar() {
  const { prefs, setPref, reset, isDefault } = useA11y();
  const { isDark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const panelId = useId();
  const titleId = useId();

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) fabRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    titleRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const pct = TEXT_STEPS[prefs.textStep];
  const stepBtn =
    `w-11 h-11 grid place-items-center rounded-full border-2 border-[#025959] dark:border-[#4ECFCF] text-[#025959] dark:text-[#4ECFCF] hover:bg-[#025959] hover:text-white dark:hover:bg-[#4ECFCF] dark:hover:text-[#0A1313] disabled:opacity-40 disabled:pointer-events-none transition-colors ${FOCUS}`;

  return (
    <div
      ref={wrapRef}
      className="fixed z-40 right-4 bottom-4 sm:right-6 sm:bottom-6 flex flex-col items-end gap-3"
      style={{ paddingBottom: "env(safe-area-inset-bottom)", paddingRight: "env(safe-area-inset-right)" }}
    >
      {open && (
        <div
          id={panelId}
          role="group"
          aria-labelledby={titleId}
          className="w-[min(92vw,22rem)] max-h-[calc(100dvh-10rem)] overflow-y-auto rounded-2xl border border-[rgba(2,89,89,.35)] dark:border-[rgba(78,207,207,.40)] bg-white dark:bg-[#101C1C] shadow-2xl p-4"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 id={titleId} ref={titleRef} tabIndex={-1} className="text-lg font-bold text-[#0A1313] dark:text-white outline-none">
              Accesibilidad
            </h2>
            <button type="button" onClick={() => close()} aria-label="Cerrar opciones de accesibilidad" className={`w-11 h-11 grid place-items-center rounded-full text-[#0A1313] dark:text-white hover:bg-[#025959]/10 dark:hover:bg-white/10 ${FOCUS}`}>
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 px-3 py-2 mb-1">
            <span className="flex flex-col">
              <span id={`${panelId}-size`} className="font-semibold text-[#0A1313] dark:text-white">Tamaño del texto</span>
              <span aria-live="polite" className="text-sm text-[#364646] dark:text-[#DCE6E6]">{pct}%</span>
            </span>
            <span role="group" aria-labelledby={`${panelId}-size`} className="flex items-center gap-2">
              <button type="button" className={stepBtn} disabled={prefs.textStep === 0} onClick={() => setPref("textStep", prefs.textStep - 1)} aria-label="Reducir texto">
                <Minus className="w-5 h-5" aria-hidden="true" />
              </button>
              <button type="button" className={stepBtn} disabled={prefs.textStep === TEXT_STEPS.length - 1} onClick={() => setPref("textStep", prefs.textStep + 1)} aria-label="Aumentar texto">
                <Plus className="w-5 h-5" aria-hidden="true" />
              </button>
            </span>
          </div>

          <Switch label="Tema oscuro" hint="Cambia entre claro y oscuro" checked={isDark} onChange={() => toggleTheme()} />
          <Switch label="Más contraste" hint="Colores y bordes más marcados" checked={prefs.contrast} onChange={(v) => setPref("contrast", v)} />
          <Switch label="Reducir movimiento" hint="Sin animaciones ni fondos en movimiento" checked={prefs.motion} onChange={(v) => setPref("motion", v)} />
          <Switch label="Subrayar enlaces" hint="Todos los enlaces con subrayado" checked={prefs.underline} onChange={(v) => setPref("underline", v)} />
          <Switch label="Espaciado del texto" hint="Más aire entre letras, palabras y líneas" checked={prefs.spacing} onChange={(v) => setPref("spacing", v)} />

          <button
            type="button"
            onClick={reset}
            disabled={isDefault}
            className={`mt-2 w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#025959] dark:border-[#4ECFCF] font-semibold text-[#025959] dark:text-[#4ECFCF] hover:bg-[#025959]/8 dark:hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors ${FOCUS}`}
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Restablecer ajustes
          </button>
        </div>
      )}

      <button
        ref={fabRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((o) => !o)}
        className={`w-14 h-14 grid place-items-center rounded-full shadow-xl bg-[#025959] text-white hover:bg-[#014040] dark:bg-[#4ECFCF] dark:text-[#0A1313] dark:hover:bg-[#7FDDDD] border-2 border-white dark:border-[#041010] transition-colors ${FOCUS}`}
      >
        <Accessibility className="w-7 h-7" aria-hidden="true" />
        <span className="sr-only">Opciones de accesibilidad</span>
      </button>
    </div>
  );
}
