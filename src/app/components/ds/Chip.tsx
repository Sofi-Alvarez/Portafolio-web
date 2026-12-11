import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

/**
 * Chip del sistema (pill, no interactivo). Ver docs/design-system/componentes/chips.md.
 *
 * - variant: tag (etiqueta de método, 26 px de alto, texto secundario), tool (herramienta con ícono,
 *   texto en semibold) o float (rótulo flotante con sombra, sobre el halo de Sobre mí).
 * - as: etiqueta HTML (span por defecto; li dentro de listas).
 */
export type ChipVariant = "tag" | "tool" | "float";

const VARIANT: Record<ChipVariant, string> = {
  tag: "inline-flex items-center h-[26px] px-2.5 border border-divider bg-surface text-caption font-normal text-ink-muted whitespace-nowrap",
  tool: "inline-flex items-center gap-2 pl-2.5 pr-3.5 py-2 bg-surface border border-line text-caption text-ink font-semibold",
  float: "block whitespace-nowrap px-3 py-1.5 text-caption font-semibold text-ink bg-surface border border-line-strong shadow-md",
};

type ChipProps<T extends ElementType> = {
  as?: T;
  variant?: ChipVariant;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export const Chip = forwardRef<HTMLElement, ChipProps<ElementType>>(function Chip(
  { as: Tag = "span", variant = "tag", className = "", children, ...rest },
  ref,
) {
  return (
    <Tag ref={ref} className={`rounded-control ${VARIANT[variant]} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
});
