import { useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router";
import {
  Contrast, Eye, Link2, Minus, MousePointer2, Plus, RotateCcw,
  Ruler, Target, Type, Volume2, VolumeX, Waves, X,
} from "lucide-react";
import type { ElementType } from "react";
import { PROFILES, TEXT_STEPS, useA11y, type Prefs, type ProfileId } from "../contexts/AccessibilityContext";

/* Símbolo universal de acceso: persona con los brazos abiertos dentro de un círculo */
function UniversalAccessIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
      <path d="M6.6 9.4c3.5 1 7.3 1 10.8 0" />
      <path d="M12 10.2V13.4" />
      <path d="M12 13.4 9.6 18M12 13.4 14.4 18" />
    </svg>
  );
}

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]";

const PROFILE_INFO: { id: ProfileId; label: string; desc: string; Icon: ElementType }[] = [
  { id: "dislexia",   label: "Dislexia",    desc: "Fuente legible y más espacio entre letras y líneas.", Icon: Type },
  { id: "bajavision", label: "Baja visión", desc: "Texto más grande, alto contraste y enlaces marcados.", Icon: Eye },
  { id: "tdah",       label: "TDAH",        desc: "Regla de lectura y sin animaciones que distraen.",     Icon: Target },
  { id: "epilepsia",  label: "Epilepsia",   desc: "Sin movimiento y colores más suaves.",                 Icon: Waves },
];

/* Va arriba de todo en el panel: es el control único de pausa del movimiento (WCAG 2.2.2) */
const MOTION_SWITCH = { label: "Pausar animaciones", hint: "Fondos y recorridos", Icon: Waves };

const SWITCHES: { key: Exclude<keyof Prefs, "textStep" | "desat">; label: string; hint: string; Icon: ElementType }[] = [
  { key: "font",     label: "Fuente legible",      hint: "Atkinson Hyperlegible",      Icon: Type },
  { key: "spacing",  label: "Espaciado del texto", hint: "Letras, palabras y líneas",  Icon: Type },
  { key: "contrast", label: "Alto contraste",      hint: "Negro, blanco y amarillo",   Icon: Contrast },
  { key: "links",    label: "Resaltar enlaces",    hint: "Subrayado y fondo",          Icon: Link2 },
  { key: "cursor",   label: "Cursor grande",       hint: "Más grande y visible",       Icon: MousePointer2 },
  { key: "ruler",    label: "Regla de lectura",    hint: "Resalta la línea que leés",  Icon: Ruler },
];

/* Interruptor accesible: botón con role="switch" y estado visible (no solo color) */
function Switch({
  label, hint, Icon, checked, onChange,
}: { label: string; hint: string; Icon: ElementType; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-full min-h-11 flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-left hover:bg-[#025959]/8 dark:hover:bg-white/10 transition-colors ${FOCUS}`}
    >
      <span className="flex items-center gap-2.5">
        <Icon className="w-5 h-5 shrink-0 text-[#025959] dark:text-[#4ECFCF]" aria-hidden="true" />
        <span className="flex flex-col leading-snug">
          <span className="font-semibold text-[#0A1313] dark:text-white">{label}</span>
          <span className="text-sm text-[#364646] dark:text-[#DCE6E6]">{hint}</span>
        </span>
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

/* Regla de lectura: franja que sigue al puntero (o al foco del teclado) y oscurece el resto */
function ReadingRuler() {
  const [y, setY] = useState(() => (typeof window === "undefined" ? 300 : Math.round(window.innerHeight * 0.4)));
  useEffect(() => {
    const move = (v: number) => setY(v);
    const onPointer = (e: PointerEvent) => move(e.clientY);
    const onTouch = (e: TouchEvent) => { if (e.touches[0]) move(e.touches[0].clientY); };
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && t !== document.body && t.getBoundingClientRect) {
        const r = t.getBoundingClientRect();
        move(r.top + Math.min(r.height, 80) / 2);
      }
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    document.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);
  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 z-30 h-14 pointer-events-none border-y-[3px] border-[#FF8300]"
      style={{ top: Math.max(0, y - 28), boxShadow: "0 0 0 100vmax rgba(0,0,0,.5)" }}
    />
  );
}

/* Lectura en voz alta con la voz del navegador, en tramos cortos (los textos largos se cortan solos) */
function useReadAloud() {
  const [reading, setReading] = useState(false);
  const [msg, setMsg] = useState("");
  const supported = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const token = useRef(0);

  const stop = () => {
    token.current += 1;
    if (supported) window.speechSynthesis.cancel();
    setReading(false);
  };

  const start = () => {
    if (!supported) { setMsg("Este navegador no tiene lectura en voz alta."); return; }
    const root = document.querySelector("main") ?? document.body;
    const text = (root as HTMLElement).innerText.replace(/\s+/g, " ").trim();
    if (!text) return;
    const chunks = text.match(/[^.!?¿]+[.!?]?\s*/g)?.flatMap((s) => s.match(/.{1,220}(\s|$)/g) ?? [s]) ?? [text];
    const id = ++token.current;
    window.speechSynthesis.cancel();
    chunks.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c);
      u.lang = "es-AR";
      if (i === chunks.length - 1) u.onend = () => { if (token.current === id) setReading(false); };
      u.onerror = () => { if (token.current === id) setReading(false); };
      window.speechSynthesis.speak(u);
    });
    setMsg("");
    setReading(true);
  };

  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [supported]);
  return { reading, msg, supported, toggle: () => (reading ? stop() : start()), stop };
}

/* Botón flotante que abre un panel con perfiles y ajustes de accesibilidad.
   Panel no modal: se cierra con Escape, con el botón de cerrar o al hacer clic afuera. */
export function AccessibilityToolbar() {
  const { prefs, setPref, isProfileOn, toggleProfile, reset, isDefault } = useA11y();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const panelId = useId();
  const titleId = useId();
  const read = useReadAloud();
  const { pathname } = useLocation();

  useEffect(() => { read.stop(); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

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
  const wideBtn =
    `w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-xl border-2 px-3.5 py-2 font-semibold transition-colors ${FOCUS}`;

  return (
    <>
      {prefs.ruler && <ReadingRuler />}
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
            className="w-[min(92vw,23.5rem)] max-h-[calc(100dvh-10rem)] overflow-y-auto rounded-2xl border border-[rgba(2,89,89,.35)] dark:border-[rgba(78,207,207,.40)] bg-white dark:bg-[#101C1C] shadow-2xl p-4"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 id={titleId} ref={titleRef} tabIndex={-1} className="text-lg font-bold text-[#0A1313] dark:text-white outline-none">
                Accesibilidad
              </h2>
              <button type="button" onClick={() => close()} aria-label="Cerrar opciones de accesibilidad" className={`w-11 h-11 grid place-items-center rounded-full text-[#0A1313] dark:text-white hover:bg-[#025959]/10 dark:hover:bg-white/10 ${FOCUS}`}>
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mb-3 pb-2 border-b border-[#025959]/20 dark:border-[#4ECFCF]/25">
              <Switch {...MOTION_SWITCH} checked={prefs.motion} onChange={(v) => setPref("motion", v)} />
            </div>

            <h3 className="mt-2 mb-2 text-sm font-bold uppercase tracking-wide text-[#364646] dark:text-[#DCE6E6]">Elegí un perfil</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {PROFILE_INFO.map(({ id, label, desc, Icon }) => {
                const on = isProfileOn(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleProfile(id)}
                    className={`flex flex-col items-start gap-1 rounded-2xl border-2 p-3 text-left transition-colors ${FOCUS} ${
                      on
                        ? "border-[#FF8300] bg-[#FF8300]/10"
                        : "border-[rgba(2,89,89,.24)] dark:border-[rgba(78,207,207,.30)] hover:border-[#025959] dark:hover:border-[#4ECFCF]"
                    }`}
                  >
                    <span className="grid place-items-center w-9 h-9 rounded-[10px] mb-0.5 bg-[#025959]/10 dark:bg-white/10 text-[#025959] dark:text-[#4ECFCF]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-bold text-[#0A1313] dark:text-white">{label}</span>
                    <span className="text-sm leading-snug text-[#364646] dark:text-[#DCE6E6]">{desc}</span>
                  </button>
                );
              })}
            </div>

            <h3 className="mt-4 mb-1 text-sm font-bold uppercase tracking-wide text-[#364646] dark:text-[#DCE6E6]">Ajustes</h3>
            <div className="flex items-center justify-between gap-3 px-2 py-1.5">
              <span className="flex flex-col leading-snug">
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

            {SWITCHES.map(({ key, label, hint, Icon }) => (
              <Switch key={key} label={label} hint={hint} Icon={Icon} checked={prefs[key]} onChange={(v) => setPref(key, v)} />
            ))}

            <button
              type="button"
              aria-pressed={read.reading}
              onClick={read.toggle}
              className={`${wideBtn} mt-2 ${
                read.reading
                  ? "bg-[#FF8300] border-[#FF8300] text-[#111827]"
                  : "border-[#025959] dark:border-[#4ECFCF] text-[#025959] dark:text-[#4ECFCF] hover:bg-[#025959]/8 dark:hover:bg-white/10"
              }`}
            >
              {read.reading ? <VolumeX className="w-5 h-5" aria-hidden="true" /> : <Volume2 className="w-5 h-5" aria-hidden="true" />}
              {read.reading ? "Detener lectura" : "Leer la página en voz alta"}
            </button>
            <p role="status" className="text-sm text-[#364646] dark:text-[#DCE6E6] empty:hidden mt-1">{read.msg}</p>

            <button
              type="button"
              onClick={() => { read.stop(); reset(); }}
              disabled={isDefault}
              className={`${wideBtn} mt-2 border-[rgba(2,89,89,.35)] dark:border-[rgba(78,207,207,.40)] text-[#364646] dark:text-[#DCE6E6] hover:bg-[#025959]/8 dark:hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none`}
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Restablecer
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
          <UniversalAccessIcon className="w-8 h-8" />
          <span className="sr-only">Opciones de accesibilidad</span>
        </button>
      </div>
    </>
  );
}
