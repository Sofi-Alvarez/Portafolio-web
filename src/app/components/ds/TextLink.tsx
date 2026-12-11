import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Enlace de texto del sistema (`<a>` con `href`, `<button>` sin él). Ver docs/design-system/componentes/botones-y-links.md.
 *
 * - inline: dentro de una frase (email y CV de Contacto). Subrayado, teal.
 * - plain: ítem de lista con ícono (datos de contacto del footer). Texto normal, teal al hover.
 * - action: acción de cierre con ícono ("Volver arriba"). Semibold teal, subrayado al hover.
 * - name: nombre de una persona (autor de la recomendación). Más grande, subrayado al hover.
 * - toggle: alterna contenido ("Leer completo"). Texto chico con línea inferior.
 * Todos miden al menos 44 px de área de toque y tienen foco naranja de 2 px con offset 2.
 */
export type TextLinkVariant = "inline" | "plain" | "action" | "name" | "toggle";

const FOCUS =
  "focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange";

const VARIANT: Record<TextLinkVariant, string> = {
  inline: `relative hit-44 font-semibold text-link underline underline-offset-4 hover:text-action-hover transition-colors rounded ${FOCUS}`,
  plain: `inline-flex items-center gap-2.5 min-h-11 min-w-11 font-normal text-ink hover:text-link transition-colors rounded ${FOCUS}`,
  action: `inline-flex items-center gap-1.5 min-h-11 font-semibold text-link hover:underline underline-offset-4 rounded ${FOCUS}`,
  name: `relative hit-44 text-body-lg font-semibold leading-tight text-ink underline-offset-4 hover:underline rounded ${FOCUS}`,
  toggle: `relative hit-44 mt-3 text-caption font-semibold text-ink border-b border-action pb-0.5 hover:text-link transition-colors ${FOCUS}`,
};

type CommonProps = { variant?: TextLinkVariant; className?: string; children?: ReactNode };
type AsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export const TextLink = forwardRef<HTMLAnchorElement | HTMLButtonElement, AsLink | AsButton>(function TextLink(
  { variant = "inline", className = "", children, ...rest },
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
