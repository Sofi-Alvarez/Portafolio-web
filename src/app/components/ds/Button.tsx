import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Botón de texto del sistema (pill). Ver docs/design-system/componentes/botones-y-links.md.
 *
 * - variant: primary (acción principal), secondary (borde de acción, sobre fondo de página; con `aria-pressed`
 *   se rellena de naranja), neutral (borde y texto neutros, para acciones secundarias de un panel) y
 *   on-brand (blanco, solo sobre superficies de marca como el banner de Useberry).
 * - size: lg (CTA de sección; texto body y body-lg desde sm), xl (botón grande, siempre body-lg) o md (barra,
 *   banners; texto body). Los tres miden al menos 44 px de alto.
 * - fullWidth: ocupa todo el ancho de su contenedor.
 * - glow: halo de marca, solo para el CTA del hero.
 * - wrap: permite que la etiqueta pase a otra línea (por defecto no se parte).
 * - Con `href` se renderiza como <a>; sin `href`, como <button>.
 */
export type ButtonVariant = "primary" | "secondary" | "neutral" | "on-brand";
export type ButtonSize = "xl" | "lg" | "md";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold " +
  "transition-[color,background-color,border-color,box-shadow] duration-(--duration-fast) " +
  "focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) " +
  "disabled:opacity-(--opacity-disabled) disabled:pointer-events-none";

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    "bg-action text-on-action hover:bg-action-hover focus-visible:outline-brand-orange",
  secondary:
    "border-2 border-action text-link hover:bg-action/10 dark:hover:bg-action/10 focus-visible:outline-brand-orange " +
    "aria-pressed:bg-brand-orange aria-pressed:border-brand-orange aria-pressed:text-on-orange " +
    "aria-pressed:hover:bg-brand-orange dark:aria-pressed:hover:bg-brand-orange",
  neutral:
    "border-2 border-line-strong text-ink-body hover:bg-action/10 dark:hover:bg-action/10 focus-visible:outline-brand-orange",
  "on-brand":
    "bg-white text-brand-teal hover:bg-on-brand-hover focus-visible:outline-white",
};

const SIZE: Record<ButtonSize, string> = {
  lg: "min-h-11 px-5 py-3.5 text-body sm:px-8 sm:py-4 sm:text-body-lg",
  xl: "min-h-11 px-7 text-body-lg",
  md: "min-h-11 px-5 text-body",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  glow?: boolean;
  wrap?: boolean;
  className?: string;
  children?: ReactNode;
};

type AsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = AsButton | AsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(
    { variant = "primary", size = "lg", fullWidth, glow, wrap, className = "", children, ...rest },
    ref,
  ) {
    const classes = [
      BASE,
      VARIANT[variant],
      SIZE[size],
      wrap ? "" : "whitespace-nowrap",
      fullWidth ? "w-full" : "",
      glow ? "shadow-glow hover:shadow-glow-hover" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if ("href" in rest && rest.href !== undefined) {
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {children}
        </a>
      );
    }
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={classes}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );
  },
);
