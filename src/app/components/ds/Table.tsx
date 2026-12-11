import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from "react";

/**
 * Tabla de datos dentro de una tarjeta de 16 px. Se desplaza dentro de su propio contenedor en pantallas
 * angostas (nunca ensancha la página). Usá `Th` y `Td`; `numeric` alinea a la derecha con cifras tabulares.
 * La primera columna de cada fila es el rótulo (`Td first`).
 */
export function Table({ caption, children, className = "", ...rest }: { caption: string; children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`rounded-card border border-line bg-surface px-4 pt-4 pb-1 overflow-x-auto ${className}`.trim()} {...rest}>
      <table className="w-full min-w-[30rem] border-collapse">
        <caption className="text-left font-semibold text-ink pb-3">{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export function Th({ numeric, className = "", ...rest }: { numeric?: boolean } & ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={`px-4 py-3 text-caption font-semibold uppercase tracking-eyebrow text-ink-muted border-b-2 border-divider ${numeric ? "text-right" : "text-left"} ${className}`.trim()}
      {...rest}
    />
  );
}

export function Td({ numeric, first, className = "", ...rest }: { numeric?: boolean; first?: boolean } & TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={`px-4 py-3.5 align-middle border-b border-divider ${first ? "font-semibold text-ink" : "text-ink-body"} ${numeric ? "text-right tabular-nums" : ""} ${className}`.trim()}
      {...rest}
    />
  );
}

/** Fila: agrupa las celdas y quita la línea de la última. */
export function Tr({ className = "", ...rest }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={`[&:last-child>td]:border-b-0 ${className}`.trim()} {...rest} />;
}
