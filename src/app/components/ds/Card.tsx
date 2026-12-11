import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

/**
 * Tarjeta del sistema. Ver docs/design-system/componentes/tarjetas.md.
 *
 * - variant: standard (16 px, `rounded-card`; lo que se repite en una lista) o featured (24 px,
 *   `rounded-card-featured`; pieza única). `featured` solo aporta el radio: su fondo, borde y sombra
 *   dependen de la pieza (degradé de Useberry, colores de las recomendaciones).
 * - border (solo standard): line (borde de tarjeta), divider (tiras que se agrupan, como el acordeón de
 *   proyectos) o strong (elementos flotantes, como el panel de accesibilidad).
 * - as: etiqueta HTML (div por defecto).
 */
export type CardVariant = "standard" | "featured";
export type CardBorder = "line" | "divider" | "strong";

const BORDER: Record<CardBorder, string> = {
  line: "border-line",
  divider: "border-divider",
  strong: "border-line-strong",
};

type CardProps<T extends ElementType> = {
  as?: T;
  variant?: CardVariant;
  border?: CardBorder;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export const Card = forwardRef<HTMLElement, CardProps<ElementType>>(function Card(
  { as: Tag = "div", variant = "standard", border = "line", className = "", children, ...rest },
  ref,
) {
  const base = variant === "featured" ? "rounded-card-featured" : `rounded-card border bg-surface ${BORDER[border]}`;
  return (
    <Tag ref={ref} className={`${base} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
});
