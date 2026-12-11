import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

/**
 * Ítem del menú desplegable mobile: fila de 18 px semibold con borde izquierdo de 4 px.
 * La sección actual (`aria-current="location"`) lleva borde naranja, texto `link` y un fondo de acción sutil.
 */
export const DrawerItem = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }>(
  function DrawerItem({ active, className = "", children, ...rest }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        aria-current={active ? "location" : undefined}
        className={`text-left py-4 text-body-lg font-semibold border-l-4 hover:text-brand-teal dark:hover:text-brand-orange hover:bg-tint dark:hover:bg-tint px-4 rounded-inner transition-colors ${active ? "border-brand-orange text-link bg-action/5 dark:bg-action/10" : "border-transparent text-ink-body"} ${className}`.trim()}
        {...rest}
      >
        {children}
      </button>
    );
  },
);
