import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

/**
 * Ítem de navegación de la barra (desktop): texto semibold de 44 px de alto mínimo con una línea naranja
 * que marca la sección actual (`aria-current="location"`).
 * Hover: sube 10 % (solo con movimiento permitido) y pasa a teal en claro y naranja en oscuro.
 */
export const NavItem = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }>(
  function NavItem({ active, className = "", children, ...rest }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        aria-current={active ? "location" : undefined}
        className={`relative min-h-11 min-w-11 px-2 rounded-inner font-semibold transition-all motion-safe:hover:scale-110 duration-(--duration-fast) hover:text-brand-teal dark:hover:text-brand-orange ${active ? "text-link" : "text-ink-body"} ${className}`.trim()}
        {...rest}
      >
        {children}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-2 right-2 bottom-1.5 h-0.5 rounded-control bg-brand-orange origin-left transition-transform duration-(--duration-base) ${active ? "scale-x-100" : "scale-x-0"}`}
        />
      </button>
    );
  },
);
