/** Formatos para los documentos de `Evidence`: tabla, bloques, lista, nota y galería con zoom. */
import type { ReactNode } from "react";
import { Card } from "../ds/Card";
import { Table, Td, Th, Tr } from "../ds/Table";
import { ZoomShot } from "./CaseStudyParts";

const SEV: Record<string, string> = {
  "Crítico": "border-error/55 bg-error-tint text-error",
  "Alto": "border-warning/55 bg-warning-tint text-warning",
  "Medio": "border-info/55 bg-info-tint text-info",
  "Bajo": "border-line-strong bg-tint text-ink-body",
};
export const Severity = ({ level }: { level: string }) => (
  <span className={`inline-block rounded-full border px-2.5 py-0.5 text-caption font-semibold ${SEV[level]}`}>{level}</span>
);

/** En pantallas chicas cada fila se apila, con el nombre de la columna adelante de los números. */
export const DocTable = ({ caption, head, numeric = [], strong = 0, rows }: {
  caption: string; head: string[]; numeric?: number[]; strong?: number; rows: ReactNode[][];
}) => (
  <Table caption={caption} className="max-sm:[&_table]:block max-sm:[&_table]:min-w-0 max-sm:[&_caption]:block max-sm:[&_tbody]:block">
    <thead className="max-sm:sr-only"><tr>{head.map((h, i) => <Th key={h} numeric={numeric.includes(i)}>{h}</Th>)}</tr></thead>
    <tbody>
      {rows.map((row, n) => (
        <Tr key={n} className="max-sm:block max-sm:border-t max-sm:border-divider max-sm:py-3">
          {row.map((cell, i) => (
            <Td key={i} first={i === strong} numeric={numeric.includes(i)} className="max-sm:block max-sm:border-0! max-sm:px-0! max-sm:py-1! max-sm:text-left!">
              {numeric.includes(i) && <span className="sm:hidden">{head[i]}: </span>}{cell}
            </Td>
          ))}
        </Tr>
      ))}
    </tbody>
  </Table>
);

export const Grid = ({ children, three }: { children: ReactNode; three?: boolean }) => (
  <div className={`grid gap-4 sm:grid-cols-2 ${three ? "lg:grid-cols-3" : ""}`}>{children}</div>
);
export const Block = ({ title, tag, children }: { title: string; tag?: string; children: ReactNode }) => (
  <Card className="p-5">
    {tag && <p className="eyebrow mb-2 text-accent-text">{tag}</p>}
    <h4 className="text-lead font-semibold leading-snug text-ink">{title}</h4>
    <div className="mt-2 space-y-2 text-body leading-normal text-ink-body">{children}</div>
  </Card>
);
export const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>
);
export const Note = ({ children }: { children: ReactNode }) => <p className="border-l-4 border-action pl-4 text-body text-ink-body">{children}</p>;
/** Pantallas con zoom. `wide`: láminas o capturas horizontales, dos por fila. */
export const Gallery = ({ items, wide }: { items: Array<[name: string, src: string]>; wide?: boolean }) => (
  <ul className={`grid gap-x-4 gap-y-8 ${wide ? "sm:grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}>
    {items.map(([name, src]) => (
      <li key={name}>
        <p className="mb-2 text-caption font-semibold text-ink">{name}</p>
        <ZoomShot src={src} alt={name} wide={wide} className="w-full" />
      </li>
    ))}
  </ul>
);
