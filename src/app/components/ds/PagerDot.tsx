import type { ButtonHTMLAttributes } from "react";

/**
 * Punto de paginación del carrusel: área de 44 × 44 px con un indicador de 10 px.
 * El punto activo se alarga a 24 px y se pinta de naranja (`aria-current`).
 * `label` es el nombre accesible (solo lector de pantalla).
 */
export function PagerDot({
  label, active, ...rest
}: { label: string; active: boolean } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  return (
    <button
      type="button"
      aria-current={active ? "true" : undefined}
      className="w-11 h-11 grid place-items-center rounded-control focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange"
      {...rest}
    >
      <span
        aria-hidden="true"
        className={`block h-2.5 rounded-control transition-all duration-(--duration-base) motion-reduce:transition-none ${
          active ? "w-6 bg-brand-orange" : "w-2.5 bg-brand-teal/25 dark:bg-white/25"
        }`}
      />
      <span className="sr-only">{label}</span>
    </button>
  );
}
