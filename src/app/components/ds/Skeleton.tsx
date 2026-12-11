import type { HTMLAttributes } from "react";

/**
 * Reserva el lugar mientras carga el contenido (evita saltos de página).
 * El tamaño lo pone quien lo usa (`className="h-4 w-3/5"`). Decorativo: `aria-hidden`.
 * Con movimiento reducido queda quieto.
 */
export function Skeleton({ className = "", ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-inner bg-[linear-gradient(90deg,var(--divider)_0,color-mix(in_srgb,var(--divider)_55%,var(--surface))_50%,var(--divider)_100%)] bg-[length:200%_100%] animate-(--animate-shimmer) motion-reduce:animate-none ${className}`.trim()}
      {...rest}
    />
  );
}
