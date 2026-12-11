import type { HTMLAttributes } from "react";

/**
 * Encabezado de sección de la landing: título (h2) y, si la sección lo tiene, una bajada.
 * El tamaño y el peso salen de los tokens de tipografía: stat en mobile, title desde `lg`.
 * La alineación, los márgenes y el ancho los pone cada sección con `className`
 * (el contenedor decide, no el título).
 */
export function SectionTitle({ className = "", children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={`text-stat lg:text-title font-extrabold leading-tight text-ink ${className}`.trim()} {...rest}>
      {children}
    </h2>
  );
}

/** Bajada bajo el título: `text-body-lg` en `ink-body`. */
export function SectionLead({ className = "", children, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`text-body-lg text-ink-body ${className}`.trim()} {...rest}>
      {children}
    </p>
  );
}
