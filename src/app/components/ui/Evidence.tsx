/**
 * Documentación de una etapa: tarjetas con el nombre y un dato de cada documento, siempre a la vista.
 * Al elegir una se abre un panel lateral con el documento; desde ahí se pasa a los demás de la etapa.
 * La conclusión va en la sección; acá, de dónde salió.
 */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { FadeSection } from "./CaseStudyParts";

export interface Doc {
  name: string;
  fact: string;
  /** Conclusión del documento, una línea de contexto y su contenido. */
  title?: string;
  lead?: string;
  body?: ReactNode;
  /** Documento que vive afuera (por ejemplo, un tablero de Figma): la tarjeta es un enlace. */
  href?: string;
}

const CARD = "focus-ring group flex h-full w-full items-center justify-between gap-4 rounded-card border border-line-strong bg-surface p-4 text-left transition-colors hover:border-action hover:bg-tint";

export function Evidence({ stage, docs }: { stage: string; docs: Doc[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const isOpen = open !== null;
  const doc = isOpen ? docs[open] : null;

  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = before; };
  }, [isOpen]);
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    dialog.current?.querySelector("[aria-current]")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [open]);

  const label = (d: Doc) => (
    <span>
      <span className="block text-body font-semibold text-ink">{d.name}</span>
      <span className="block text-caption text-ink-muted">{d.fact}</span>
    </span>
  );

  return (
    <FadeSection>
      <p className="eyebrow mb-4 text-accent-text">Ver la documentación</p>
      <ul className={`grid gap-3 sm:grid-cols-2 ${docs.length % 2 ? "lg:grid-cols-3" : ""}`}>
        {docs.map((d, i) => (
          <li key={d.name}>
            {d.href ? (
              <a href={d.href} target="_blank" rel="noopener noreferrer" className={CARD}>
                {label(d)}
                <ExternalLink aria-hidden="true" className="size-5 shrink-0 text-link" />
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            ) : (
              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(i)} className={CARD}>
                {label(d)}
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-link transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </li>
        ))}
      </ul>

      <dialog ref={dialog} aria-labelledby={titleId} onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="evidence-sheet my-0 mr-0 ml-auto h-dvh max-h-none w-full max-w-4xl bg-page p-0 text-ink shadow-2xl backdrop:bg-black/60">
        {doc && (
          <div className="flex h-full flex-col">
            <header className="border-b border-divider bg-surface px-5 pt-4 pb-3 sm:px-8">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-accent-text">{stage}</p>
                <button type="button" aria-label="Cerrar documentación" onClick={() => dialog.current?.close()}
                  className="focus-ring grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-tint">
                  <X aria-hidden="true" className="size-6" />
                </button>
              </div>
              <ul className="mt-2 flex gap-2 overflow-x-auto p-1 scrollbar-hide" aria-label="Documentos de esta etapa">
                {docs.map((d, i) => !d.href && (
                  <li key={d.name}>
                    <button type="button" aria-current={open === i ? "true" : undefined} onClick={() => setOpen(i)}
                      className={`focus-ring min-h-11 whitespace-nowrap rounded-full border px-4 text-caption font-semibold ${open === i ? "border-action bg-action text-on-action" : "border-line-strong text-ink-body hover:bg-tint"}`}>
                      {d.name}
                    </button>
                  </li>
                ))}
              </ul>
            </header>
            <div ref={scroller} tabIndex={0} role="region" aria-labelledby={titleId} className="flex-1 overflow-y-auto overscroll-contain px-5 py-8 outline-none sm:px-8">
              <h2 id={titleId} className="text-title-sm sm:text-stat font-extrabold leading-snug text-ink">{doc.title}</h2>
              {doc.lead && <p className="mt-3 max-w-measure text-body-lg leading-normal text-ink-body">{doc.lead}</p>}
              <div className="mt-8 space-y-6">{doc.body}</div>
            </div>
          </div>
        )}
      </dialog>
    </FadeSection>
  );
}
