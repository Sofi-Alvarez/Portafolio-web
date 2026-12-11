import { cloneElement, useId, useState } from "react";
import type { ReactElement } from "react";

/**
 * Aclaración corta de un control (por ejemplo, un botón de ícono). Aparece con el mouse y con el foco del
 * teclado, se cierra con Esc y no contiene nada que haya que tocar. El nombre accesible del control sigue
 * en su `aria-label`: el tooltip es un refuerzo, no el único nombre.
 * Fondo `ink` y texto `page` (alto contraste en los dos temas), 12 px, 14 px semibold.
 */
export function Tooltip({ label, children }: { label: string; children: ReactElement<{ "aria-describedby"?: string }> }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
    >
      {cloneElement(children, { "aria-describedby": id })}
      <span
        role="tooltip"
        id={id}
        className={`absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 z-(--z-popover) whitespace-nowrap rounded-inner bg-ink px-3 py-1.5 text-caption font-semibold text-page pointer-events-none transition-opacity duration-(--duration-fast) motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`}
      >
        {label}
        <span aria-hidden="true" className="absolute top-full left-1/2 -ml-1.5 border-[6px] border-transparent border-t-ink" />
      </span>
    </span>
  );
}
