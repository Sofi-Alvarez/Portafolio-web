import type { HTMLAttributes } from "react";

/**
 * Contenedor de sección: centrado, con el gutter horizontal del sitio (24 px, 48 px desde lg).
 * - size: `content` (80 rem, páginas anchas) o `narrow` (72 rem, secciones de lectura).
 * - layered: lo apila sobre los fondos decorativos de la sección (`--z-content`).
 */
export function Container({ size = "content", layered = false, className = "", ...rest }: HTMLAttributes<HTMLDivElement> & { size?: "content" | "narrow"; layered?: boolean }) {
  const classes = `${layered ? "relative z-(--z-content) " : ""}${size === "narrow" ? "max-w-narrow" : "max-w-content"} mx-auto px-6 lg:px-12 ${className}`.trim();
  return <div className={classes} {...rest} />;
}
