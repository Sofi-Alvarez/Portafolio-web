import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Enlace de texto del sistema (`<a>` con `href`, `<button>` sin él). Ver docs/design-system/componentes/botones-y-links.md.
 *
 * - link: teal, semibold y subrayado; al hover se oscurece un paso. Para enlaces dentro de una frase, acciones
 *   de texto ("Volver arriba") y alternar contenido ("Leer completo").
 * - neutral: color de tinta que pasa a teal al hover, sin subrayado. Para ítems de lista y nombres.
 * El tamaño, el peso (en neutral) y el layout salen del contexto vía `className`. Todos tienen área de toque
 * de 44 px y foco naranja de 2 px con offset 2.
 */
export type TextLinkVariant = "link" | "neutral";

const FOCUS =
  "focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange";

const VARIANT: Record<TextLinkVariant, string> = {
  link: `relative hit-44 font-semibold text-link underline underline-offset-4 hover:text-action-hover transition-colors rounded ${FOCUS}`,
  neutral: `text-ink hover:text-link transition-colors rounded ${FOCUS}`,
};

type CommonProps = { variant?: TextLinkVariant; className?: string; children?: ReactNode };
type AsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export const TextLink = forwardRef<HTMLAnchorElement | HTMLButtonElement, AsLink | AsButton>(function TextLink(
  { variant = "link", className = "", children, ...rest },
  ref,
) {
  const classes = `${VARIANT[variant]} ${className}`.trim();
  if ("href" in rest && rest.href !== undefined) {
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
});
