import type { ElementType } from "react";

/**
 * Interruptor con etiqueta: fila de 44 px con ícono, título, aclaración y la pista.
 * Es un `button` con `role="switch"`: el estado se anuncia con `aria-checked` y se ve
 * por la posición de la perilla, no solo por el color.
 * Colores: apagado `switch-off`, encendido `action` con perilla `on-action`.
 */
export function Switch({
  label, hint, Icon, checked, onChange,
}: { label: string; hint: string; Icon: ElementType; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="w-full min-h-11 flex items-center justify-between gap-3 rounded-inner px-2 py-2 text-left hover:bg-tint transition-colors focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange"
    >
      <span className="flex items-center gap-2.5">
        <Icon className="w-5 h-5 shrink-0 text-link" aria-hidden="true" />
        <span className="flex flex-col leading-snug">
          <span className="font-semibold text-ink">{label}</span>
          <span className="text-caption font-normal text-ink-body">{hint}</span>
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`relative shrink-0 w-12 h-7 rounded-control border-2 transition-colors ${
          checked ? "bg-action border-action" : "bg-transparent border-switch-off"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-control transition-transform ${
            checked ? "translate-x-5 bg-on-action" : "bg-switch-off"
          }`}
        />
      </span>
    </button>
  );
}
