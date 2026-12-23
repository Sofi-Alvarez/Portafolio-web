/**
 * Estructura de un caso de estudio, con las decisiones tomadas sobre Milestone:
 * portada a la izquierda, ficha, resultados, problema, decisiones, etapas con imagen al lado,
 * aprendizajes, contacto centrado. El texto largo no se borra: va en `Detail`.
 * Fondos: `band` solo para resultados, decisiones y contacto; el resto alterna `page` y `alt`.
 */
import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../ds/Button";
import { Card } from "../ds/Card";
import { Chip } from "../ds/Chip";
import { Container } from "../ds/Container";
import { SectionTitle, SectionLead } from "../ds/SectionHeading";
import { DecisionBlock, FadeSection, StageIntro, StageLabel, ToolChips, Shot } from "./CaseStudyParts";

const INNER = "max-w-content mx-auto px-6 lg:px-12";

/** Texto y material completo de una sección, plegado para que no compita con el resumen. */
export function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group rounded-card-featured border border-divider bg-surface">
      <summary className="focus-ring flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-card-featured px-6 py-4 text-body font-semibold text-ink [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-link transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-divider bg-page p-4 sm:p-8">{children}</div>
    </details>
  );
}

export function CaseHero({ logo, logoAlt, eyebrow, title, accent, description, tags, children, visual }: {
  logo?: string; logoAlt?: string; eyebrow: string; title: string; accent: string;
  description: string; tags: string[]; children?: ReactNode; visual: ReactNode;
}) {
  return (
    <section id="inicio" aria-label="Presentación del caso de estudio" className="bg-page pt-28 md:pt-32 pb-16 md:pb-24 scroll-mt-20">
      <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          {logo && <img src={logo} alt={logoAlt ?? ""} className="mb-5 h-20 w-auto rounded-card" />}
          <p className="eyebrow text-accent-text mb-8">{eyebrow}</p>
          <h1 className="text-stat sm:text-title font-extrabold leading-tight text-ink">
            {title} <span className="text-link">{accent}</span>
          </h1>
          <p className="mt-6 text-lead max-w-measure text-ink-body">{description}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {tags.map((t) => <Chip as="li" key={t} variant="tag">{t}</Chip>)}
          </ul>
          {children && <div className="mt-10 flex flex-col sm:flex-row items-start gap-3">{children}</div>}
        </div>
        {visual}
      </Container>
    </section>
  );
}

/** Dos pantallas del producto para la portada. */
export function HeroShots({ shots }: { shots: Array<{ src: string; alt: string }> }) {
  return (
    <div className="flex items-start gap-3 sm:gap-6">
      {shots.map((s, i) => <Shot eager key={s.src} {...s} className={`w-[45%] max-w-60 ${i ? "mt-10" : ""}`} />)}
    </div>
  );
}

export function Ficha({ items, tools }: { items: Array<[string, string]>; tools: string[] }) {
  return (
    <section id="resumen" aria-label="Ficha del proyecto" className="py-10 bg-alt border-y border-divider scroll-mt-20">
      <Container>
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([label, value]) => (
            <div key={label}>
              <dt className="eyebrow text-ink-muted mb-1.5">{label}</dt>
              <dd className="text-body font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6"><ToolChips names={tools} /></div>
      </Container>
    </section>
  );
}

/** Un resultado principal y, debajo, los secundarios. Ningún dato se repite en otra parte. */
export function Results({ title, lead, value, text, stats }: {
  title: string; lead: string; value: string; text: string; stats: Array<{ val: string; unit: string }>;
}) {
  return (
    <section id="resultados" className="py-16 md:py-24 bg-band scroll-mt-20">
      <div className={INNER}>
        <FadeSection className="mb-10">
          <SectionTitle className="text-white!">{title}</SectionTitle>
          <SectionLead className="mt-3 max-w-measure text-white/90!">{lead}</SectionLead>
        </FadeSection>
        <FadeSection delay={.05}>
          <Card className="p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="text-display font-extrabold leading-tight text-link whitespace-nowrap">{value}</p>
            <p className="text-lead text-ink leading-snug max-w-sm">{text}</p>
          </Card>
          <div className={`mt-4 grid gap-4 ${stats.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {stats.map(({ val, unit }) => (
              <Card key={val + unit} className="p-6">
                <p className="text-stat font-extrabold text-link">{val}</p>
                <p className="text-ink-body text-body leading-snug mt-1">{unit}</p>
              </Card>
            ))}
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

export function ProblemSection({ title, lead, cards, quote, children }: {
  title: string; lead: string; cards: Array<[string, string]>; quote: string; children: ReactNode;
}) {
  return (
    <section id="empatizar" className="py-16 md:py-24 scroll-mt-20 bg-page">
      <div className={`${INNER} space-y-12`}>
        <FadeSection>
          <StageLabel text="El problema" />
          <SectionTitle className="mb-4">{title}</SectionTitle>
          <p className="text-body-lg text-ink-body max-w-measure leading-normal">{lead}</p>
        </FadeSection>
        <FadeSection delay={.05}>
          <ol className="grid gap-4 md:grid-cols-3">
            {cards.map(([t, d], i) => (
              <Card as="li" key={t} className="p-6">
                <p className="text-stat font-extrabold text-accent-text">{i + 1}</p>
                <p className="text-lead font-semibold text-ink">{t}</p>
                <p className="text-body text-ink-body mt-1 leading-snug">{d}</p>
              </Card>
            ))}
          </ol>
          <blockquote className="mt-4 rounded-card-featured bg-band text-white p-8 sm:p-12">
            <p className="text-title-sm sm:text-stat font-extrabold leading-snug max-w-measure">{quote}</p>
          </blockquote>
        </FadeSection>
        {children}
      </div>
    </section>
  );
}

type Decision = Parameters<typeof DecisionBlock>[0];

export function Decisions({ title, items }: { title: string; items: Decision[] }) {
  return (
    <section id="decisiones" className="py-16 md:py-24 scroll-mt-20 bg-band">
      <div className={`${INNER} space-y-10`}>
        <FadeSection><SectionTitle className="text-white!">{title}</SectionTitle></FadeSection>
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((d) => <FadeSection key={d.title}><DecisionBlock {...d} /></FadeSection>)}
        </div>
      </div>
    </section>
  );
}

export function Stage({ id, alt, stage, title, lead, visual, children }: {
  id: string; alt?: boolean; stage: string; title: string; lead: string; visual: ReactNode; children?: ReactNode;
}) {
  return (
    <section id={id} className={`py-16 md:py-20 scroll-mt-20 ${alt ? "bg-alt" : "bg-page"}`}>
      <div className={`${INNER} space-y-12`}>
        <FadeSection><StageIntro stage={stage} title={title} lead={lead} visual={visual} /></FadeSection>
        {children}
      </div>
    </section>
  );
}

export function Reflection({ title, cards, roadmap, children }: {
  title: string; cards: Array<[string, string]>; roadmap?: string[]; children?: ReactNode;
}) {
  return (
    <section id="reflexion" className="py-16 md:py-20 bg-page scroll-mt-20">
      <div className={`${INNER} space-y-10`}>
        <FadeSection>
          <SectionTitle className="mb-8">{title}</SectionTitle>
          <div className="grid gap-4 md:grid-cols-3">
            {cards.map(([t, d]) => (
              <Card key={t} className="p-6">
                <p className="text-lead font-semibold text-ink mb-2 leading-snug">{t}</p>
                <p className="text-body text-ink-body leading-normal">{d}</p>
              </Card>
            ))}
          </div>
        </FadeSection>
        {roadmap && (
          <FadeSection delay={.06}>
            <p className="eyebrow mb-3 text-accent-text">Roadmap</p>
            <ul className="flex flex-wrap gap-2">
              {roadmap.map((r) => <Chip as="li" key={r} variant="tool" className="whitespace-normal">{r}</Chip>)}
            </ul>
          </FadeSection>
        )}
        {children}
      </div>
    </section>
  );
}

export function CaseContact({ name }: { name: string }) {
  const navigate = useNavigate();
  return (
    <section id="contacto-caso" className="bg-band py-24 md:py-32">
      <Container size="narrow" className="text-center">
        <FadeSection className="space-y-8">
          <div className="space-y-4">
            <p className="eyebrow text-white/90">¿Siguiente paso?</p>
            <SectionTitle className="text-white!">
              ¿Querés trabajar conmigo? <span className="text-brand-orange">Escribime.</span>
            </SectionTitle>
          </div>
          <Button variant="on-brand" size="xl" className="py-4"
            onClick={() => navigate("/", { state: { section: "contact" } })}
            data-ga-action="contact_click" data-ga-method="case_cta" data-ga-category="CTA"
            data-ga-label={`Contactar - ${name}`}>
            Ir a contacto
          </Button>
        </FadeSection>
      </Container>
    </section>
  );
}

export function CaseEnd({ next, nextLabel }: { next: string; nextLabel: string }) {
  const navigate = useNavigate();
  return (
    <section className="py-10 bg-page border-t border-divider">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Button variant="neutral" size="md" onClick={() => navigate("/")}>
            <ArrowLeft aria-hidden="true" className="size-(--size-icon)" />
            Volver al portfolio
          </Button>
          <Button variant="secondary" size="md" onClick={() => navigate(next)}>
            {nextLabel}
            <ArrowRight aria-hidden="true" className="size-(--size-icon)" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** Dos imágenes quietas, lado a lado, cada una con su etiqueta corta. */
export function Pair({ items }: { items: Array<{ when: string; src: string; alt: string }> }) {
  return (
    <div className="flex justify-center gap-4 sm:gap-6">
      {items.map(({ when, src, alt }) => (
        <figure key={when} className="w-1/2 max-w-52">
          <figcaption className="eyebrow mb-3 text-center text-accent-text">{when}</figcaption>
          <Shot src={src} alt={alt} className="w-full aspect-[390/884] object-cover object-top" />
        </figure>
      ))}
    </div>
  );
}
