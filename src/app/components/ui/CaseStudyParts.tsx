/**
 * Piezas compartidas de los casos de estudio (antes copiadas en cada caso):
 *  - FadeSection: entrada al hacer scroll
 *  - StageLabel: marcador de etapa del proceso (01 · Empatizar…)
 *  - ProcessStepper: recorrido de etapas, con anclas
 *  - ToolChips: herramientas como Chip del sistema + ToolGlyph
 *  - Shot: captura del producto, con marco
 *  - ZoomShot: miniatura que se amplía en una ventana
 *  - StageIntro: etapa del proceso con título-conclusión, bajada corta y gráfico
 *  - DecisionBlock: problema → decisión, con la pantalla que lo resuelve
 *  - ContributionSection: bloque «Mi aporte al proyecto» (qué hice yo), igual en todos los casos
 * Solo usan tokens y componentes del sistema.
 */
import { useRef, type ElementType, type ReactNode } from "react";
import { X, ZoomIn } from "lucide-react";
import { motion } from "motion/react";
import { Chip } from "../ds/Chip";
import { Card } from "../ds/Card";
import { SectionTitle } from "../ds/SectionHeading";
import { ToolGlyph } from "./ToolGlyph";
import { scrollBehavior } from "../../utils/motion";

export function FadeSection({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>{children}</motion.div>
  );
}

/** Marcador de etapa (`01 · Empatizar`): etiqueta interna del recorrido, no encabezado de sección. */
export function StageLabel({ text }: { text: string }) {
  return <p className="eyebrow text-accent-text mb-3">{text}</p>;
}

export interface ProcessStep { id: string; label: string; Icon: ElementType }

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

export function ProcessStepper({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-6">
      <div className="flex items-start justify-between min-w-[480px] sm:min-w-0 px-2 sm:px-8 lg:px-16">
        {steps.map((step, i) => (
          <div key={step.id} className="contents">
            <motion.button type="button" onClick={() => scrollTo(step.id)}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="focus-ring group flex flex-col items-center gap-3 flex-shrink-0 w-[72px] sm:w-24 rounded-inner">
              <span className="w-14 h-14 rounded-full border-2 border-line-strong bg-surface flex items-center justify-center transition-colors duration-(--duration-fast) group-hover:bg-action group-hover:border-action">
                <step.Icon aria-hidden="true" className="size-(--size-icon-lg) text-link transition-colors duration-(--duration-fast) group-hover:text-on-action" />
              </span>
              <span className="text-caption font-semibold text-center leading-tight text-ink">{step.label}</span>
            </motion.button>
            {i < steps.length - 1 && (
              <div aria-hidden="true" className="flex-1 flex items-start pt-7 min-w-[24px]">
                <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 + 0.15, ease: "easeOut" }}
                  className="w-full origin-left h-0.5 rounded-control bg-line-strong" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Herramientas utilizadas. El nombre debe existir en ToolGlyph. */
export function ToolChips({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((t) => (
        <Chip as="li" key={t} variant="tool">
          <ToolGlyph name={t} className="size-(--size-icon)" color={t === "Maze" ? "currentColor" : undefined} />
          {t}
        </Chip>
      ))}
    </ul>
  );
}

/** Captura del producto. `className` fija el ancho; la imagen conserva su proporción. */
export function Shot({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async"
      className={`block rounded-card-featured border border-line-strong bg-capture shadow-capture ${className}`} />
  );
}

type Screen = { src: string; alt: string; wide?: boolean };

/** Miniatura de una pantalla que se abre en grande. <dialog> resuelve foco, Esc y lectores de pantalla. */
export function ZoomShot({ src, alt, wide, className = "" }: Screen & { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  /* Abrir suma un paso al historial: el gesto «atrás» cierra la imagen en lugar de salir del caso. */
  const open = () => {
    dialog.current?.showModal();
    window.history.pushState({ ...window.history.state, zoom: true }, "");
    const onBack = () => dialog.current?.close();
    window.addEventListener("popstate", onBack);
    dialog.current?.addEventListener("close", () => {
      window.removeEventListener("popstate", onBack);
      if (window.history.state?.zoom) window.history.back();
    }, { once: true });
  };
  return (
    <>
      <button type="button" onClick={open} aria-label={`Ampliar pantalla: ${alt}`}
        className={`focus-ring group relative block shrink-0 cursor-zoom-in rounded-card-featured ${className}`}>
        <Shot src={src} alt="" className={`w-full object-cover object-top ${wide ? "aspect-[16/10]" : "aspect-[9/18]"}`} />
        <span aria-hidden="true" className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full border-2 border-on-action bg-action text-on-action shadow-md transition-transform group-hover:scale-110">
          <ZoomIn className="size-5" />
        </span>
      </button>
      {/* Un clic en cualquier parte (fondo, imagen o botón) cierra. */}
      <dialog ref={dialog} aria-label={alt} onClick={() => dialog.current?.close()}
        className="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-black/80">
        <button type="button" aria-label="Cerrar" className="focus-ring fixed top-4 right-4 grid size-11 place-items-center rounded-full bg-page text-ink">
          <X className="size-6" />
        </button>
        <img src={src} alt={alt} className="max-h-[88vh] max-w-[92vw] rounded-card-featured" />
      </dialog>
    </>
  );
}

/**
 * Etapa del proceso: texto a la izquierda y al lado un gráfico que muestra lo que dice el título.
 */
export function StageIntro({ stage, title, lead, visual }: {
  stage: string; title: string; lead: string; visual: ReactNode;
}) {
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
      <div>
        <StageLabel text={stage} />
        <SectionTitle className="mb-4">{title}</SectionTitle>
        <p className="text-body-lg text-ink-body max-w-measure leading-normal">{lead}</p>
      </div>
      <div className="rounded-card-featured border border-divider bg-surface p-4 sm:p-6">{visual}</div>
    </div>
  );
}

/** Problema → decisión → pantalla, compacto para ver varias decisiones a la vez. */
export function DecisionBlock({ title, problem, decision, shot }: {
  title: string; problem: string; decision: string; shot: Screen;
}) {
  return (
    <Card as="article" className={`flex h-full flex-col overflow-hidden ${shot.wide ? "" : "sm:flex-row"}`}>
      <div className="flex-1 p-6">
        <h3 className="text-title-sm font-extrabold text-ink leading-snug mb-5">{title}</h3>
        <p className="eyebrow text-ink-muted mb-1">Problema</p>
        <p className="text-body text-ink-body leading-normal mb-4">{problem}</p>
        <p className="eyebrow text-accent-text mb-1">Decisión</p>
        <p className="text-body font-semibold text-ink leading-normal">{decision}</p>
      </div>
      <div className={`flex items-center justify-center border-t border-divider bg-surface p-4 ${shot.wide ? "" : "sm:border-t-0 sm:border-l"}`}>
        <ZoomShot {...shot} className={shot.wide ? "w-full max-w-sm" : "w-36"} />
      </div>
    </Card>
  );
}

/**
 * Acento de una pieza de contenido (tarjeta, ícono, punto). Los casos marcan cada pieza con el
 * hex de marca ("#025959" teal, "#FF8300" naranja; cualquier otro, neutro); acá se traduce a tokens
 * que cambian solos con el tema y mantienen el contraste (texto sobre relleno, texto de acento).
 */
export const ACCENT = {
  teal:    { solid: "bg-action text-on-action",             tint: "bg-action/10",       icon: "text-link",        text: "text-link",        dot: "bg-action",       border: "border-action" },
  orange:  { solid: "bg-brand-orange text-on-orange",       tint: "bg-brand-orange/10", icon: "text-accent-text", text: "text-ink",         dot: "bg-brand-orange", border: "border-brand-orange" },
  error:   { solid: "bg-error text-page",                  tint: "bg-error-tint",      icon: "text-error",       text: "text-error",       dot: "bg-error",        border: "border-error" },
  neutral: { solid: "bg-ink-body text-page",                tint: "bg-tint",            icon: "text-ink-body",    text: "text-ink-body",    dot: "bg-ink-muted",    border: "border-line-strong" },
} as const;

export function accentOf(hex: string) {
  const h = hex.toLowerCase();
  if (h === "#025959" || h === "#014040" || h === "#012e2e" || h === "#4ecfcf") return ACCENT.teal;
  if (h === "#ff8300" || h === "#e87500") return ACCENT.orange;
  if (h === "#dc2626") return ACCENT.error;
  return ACCENT.neutral;
}

/** «Mi aporte al proyecto»: pares área / qué hice. Mismo formato en los cinco casos. */
export function ContributionSection({ items, background = "bg-page" }: {
  items: Array<{ term: string; desc: string }>; background?: string;
}) {
  return (
    <section id="aporte" aria-labelledby="aporte-titulo" className={`py-16 md:py-24 ${background}`}>
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <FadeSection>
          <SectionTitle id="aporte-titulo" className="mb-8">Mi aporte al proyecto</SectionTitle>
          <Card className="p-6 sm:p-8">
            <dl className="divide-y divide-divider">
              {items.map(({ term, desc }) => (
                <div key={term} className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <dt className="text-body font-semibold text-ink">{term}</dt>
                  <dd className="text-body text-ink-body leading-normal">{desc}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </FadeSection>
      </div>
    </section>
  );
}
