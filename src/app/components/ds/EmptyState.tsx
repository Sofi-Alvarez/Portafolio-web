import type { ReactNode } from "react";

/**
 * Lista o sección sin contenido: dice por qué y ofrece una sola acción.
 * Ícono de 56 px sobre `tint`, título de 18 px, una línea de ayuda, acción opcional (un `Button`).
 */
export function EmptyState({ icon, title, description, children }: { icon: ReactNode; title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 px-4 py-6">
      <span aria-hidden="true" className="grid place-items-center w-14 h-14 rounded-control bg-tint text-link [&>svg]:w-7 [&>svg]:h-7">{icon}</span>
      <h3 className="m-0 text-body-lg font-semibold text-ink">{title}</h3>
      {description && <p className="m-0 max-w-[34ch] text-body text-ink-body">{description}</p>}
      {children}
    </div>
  );
}
