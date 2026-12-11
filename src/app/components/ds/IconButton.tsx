import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Botón de ícono del sistema. Ver docs/design-system/componentes/botones-y-links.md.
 *
 * - label: obligatorio; es el aria-label (el botón no tiene texto visible).
 * - variant: tint (flechas del carrusel), outline (pasos, flechas de Proceso), ghost (cerrar, tema, menú),
 *   solid (botón flotante de accesibilidad).
 * - size: md (44 px), sm (40 px visibles con área de toque de 44 px) y lg (56 px).
 * - shape: pill (default) o soft (12 px). `soft` solo lo usan los botones de la barra; está pendiente de
 *   unificar con pill.
 */
export type IconButtonVariant = "tint" | "outline" | "ghost" | "solid";
export type IconButtonSize = "sm" | "md" | "lg";

const BASE =
  "grid place-items-center p-0 transition-colors duration-(--duration-fast) " +
  "focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange " +
  "disabled:opacity-(--opacity-disabled) disabled:pointer-events-none " +
  "aria-disabled:opacity-(--opacity-disabled) aria-disabled:cursor-default";

const VARIANT: Record<IconButtonVariant, string> = {
  tint: "text-ink bg-brand-teal/10 hover:bg-brand-teal/20 dark:bg-white/12 dark:hover:bg-white/22",
  outline:
    "border-action text-link not-aria-disabled:hover:bg-action not-aria-disabled:hover:text-on-action",
  ghost: "text-ink hover:bg-tint",
  solid:
    "bg-action text-on-action hover:bg-action-hover border-2 border-white dark:border-page shadow-xl",
};

const SIZE: Record<IconButtonSize, string> = {
  sm: "relative hit-44 w-10 h-10 shrink-0",
  md: "w-11 h-11",
  lg: "w-14 h-14",
};

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> & {
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  shape?: "pill" | "soft";
  children: ReactNode;
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, variant = "ghost", size = "md", shape = "pill", className = "", children, ...rest },
  ref,
) {
  const border = variant === "outline" ? (size === "sm" ? "border-[1.5px]" : "border-2") : "";
  const classes = [BASE, VARIANT[variant], SIZE[size], border, shape === "pill" ? "rounded-control" : "rounded-inner", className]
    .filter(Boolean)
    .join(" ");
  return (
    <button ref={ref} type="button" aria-label={label} className={classes} {...rest}>
      {children}
    </button>
  );
});
