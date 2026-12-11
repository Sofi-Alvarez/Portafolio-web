import { forwardRef } from "react";
import { Link } from "react-router";
import type { ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Enlace de acción con círculo naranja ("Ver caso" en las tarjetas de proyecto).
 * Es la única pieza con el círculo de marca: el círculo crece, se eleva y la flecha se desplaza al hover
 * (con movimiento reducido, solo cambia el color).
 */
export const CircleLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof Link>>(function CircleLink(
  { className = "", children, ...rest },
  ref,
) {
  return (
    <Link
      ref={ref}
      className={`group relative hit-44 inline-flex items-center gap-2 text-body font-semibold text-ink transition-[transform,box-shadow] duration-(--duration-base) hover:-translate-y-0.5 rounded-control focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange ${className}`}
      {...rest}
    >
      {children}
      <span className="grid place-items-center w-[2.4em] h-[2.4em] rounded-control bg-brand-orange text-on-orange transition-[box-shadow,transform,background-color] duration-(--duration-base) group-hover:bg-brand-orange-hover group-hover:scale-110 group-hover:shadow-lift motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <ArrowUpRight
          className="w-[1em] h-[1em] transition-transform duration-(--duration-base) group-hover:translate-x-[2px] group-hover:-translate-y-[2px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          strokeWidth={2.4}
          aria-hidden="true"
        />
      </span>
    </Link>
  );
});
