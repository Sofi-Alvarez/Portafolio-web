import type { HTMLAttributes } from "react";
import { TONE, type Tone } from "./tone";

/**
 * Etiqueta corta de estado o contador. Pill de 24 px, 14 px semibold.
 * - `tone`: fondo del color de estado al 12 % sobre `surface`, texto del color de estado, punto delante.
 * - `count`: contador naranja (`brand-orange` con `on-orange`), para números sueltos.
 * El estado siempre se dice también con texto: el punto no es el único indicio.
 */
export function Badge({
  tone, count, className = "", children, ...rest
}: ({ tone: Tone; count?: never } | { count: true; tone?: never }) & HTMLAttributes<HTMLSpanElement>) {
  const base = "inline-flex items-center gap-1.5 min-h-6 rounded-control px-2.5 text-caption font-semibold";
  if (count) {
    return <span className={`${base} min-w-6 justify-center bg-brand-orange text-on-orange ${className}`.trim()} {...rest}>{children}</span>;
  }
  const t = TONE[tone!];
  return (
    <span className={`${base} ${t.tint} ${t.text} ${className}`.trim()} {...rest}>
      <span aria-hidden="true" className="w-2 h-2 rounded-control bg-current" />
      {children}
    </span>
  );
}
