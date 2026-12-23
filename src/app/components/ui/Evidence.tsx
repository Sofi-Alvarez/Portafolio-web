/**
 * Documentación de una etapa: un desplegable por documento, con su nombre y un dato siempre a la vista.
 * La conclusión va en la sección; acá, de dónde salió. Usa `<details>` nativo: funciona con teclado y lector
 * de pantalla, y el buscador del navegador encuentra lo que hay adentro.
 */
import type { ReactNode } from "react";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { FadeSection } from "./CaseStudyParts";

export interface Doc {
  name: string;
  fact: string;
  /** Conclusión del documento, una línea de contexto y su contenido. */
  title?: string;
  lead?: string;
  body?: ReactNode;
  /** Documento que vive afuera (por ejemplo, un tablero de Figma): la fila es un enlace. */
  href?: string;
}

const ROW = "focus-ring flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 rounded-card px-5 py-3 text-left hover:bg-tint";

const Label = ({ name, fact }: Doc) => (
  <span className="flex flex-1 flex-col sm:flex-row sm:items-baseline sm:gap-4">
    <span className="text-body-lg font-semibold text-ink sm:w-64 sm:shrink-0">{name}</span>
    <span className="text-body text-ink-body">{fact}</span>
  </span>
);

/** Cierra desde el final y devuelve el foco a la fila, para no perder el lugar. */
function closeFrom(button: HTMLElement) {
  const details = button.closest("details");
  const summary = details?.querySelector("summary");
  if (!details || !summary) return;
  details.open = false;
  summary.focus({ preventScroll: true });
  summary.scrollIntoView({ block: "center" });
}

export function Evidence({ docs }: { docs: Doc[] }) {
  return (
    <FadeSection>
      <p className="eyebrow mb-4 text-accent-text">Documentación</p>
      <ul className="space-y-3">
        {docs.map((d) => (
          <li key={d.name} className="rounded-card border border-line-strong bg-surface">
            {d.href ? (
              <a href={d.href} target="_blank" rel="noopener noreferrer" className={ROW}>
                <Label {...d} />
                <ExternalLink aria-hidden="true" className="size-5 shrink-0 text-link" />
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            ) : (
              <details className="group">
                <summary className={`${ROW} list-none [&::-webkit-details-marker]:hidden`}>
                  <Label {...d} />
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-link transition-transform group-open:rotate-180" />
                </summary>
                <div className="rounded-b-card border-t border-divider bg-page px-5 py-8 sm:px-8">
                  <h3 className="text-title-sm font-extrabold leading-snug text-ink">{d.title}</h3>
                  {d.lead && <p className="mt-2 max-w-measure text-body-lg leading-normal text-ink-body">{d.lead}</p>}
                  <div className="mt-6 space-y-6">{d.body}</div>
                  <button type="button" onClick={(e) => closeFrom(e.currentTarget)}
                    className="focus-ring mt-6 inline-flex min-h-11 items-center gap-2 rounded-full text-body font-semibold text-link hover:underline">
                    <ChevronUp aria-hidden="true" className="size-5" /> Cerrar {d.name.charAt(0).toLowerCase() + d.name.slice(1)}
                  </button>
                </div>
              </details>
            )}
          </li>
        ))}
      </ul>
    </FadeSection>
  );
}
