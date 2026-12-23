/**
 * Estructura de un caso de estudio, con las decisiones tomadas sobre Milestone:
 * portada a la izquierda, ficha, resultados, problema, decisiones, etapas con imagen al lado,
 * aprendizajes, contacto centrado. La conclusión de cada sección queda a la vista, con un solo
 * componente (Rows, Versus, Terms, IdentityBoard); los documentos que la sostienen se abren desde `Evidence`.
 * Fondos: `band` solo para resultados, decisiones y contacto; el resto alterna `page` y `alt`.
 */
import type { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { Button } from "../ds/Button";
import { Card } from "../ds/Card";
import { Chip } from "../ds/Chip";
import { Container } from "../ds/Container";
import { SectionTitle, SectionLead } from "../ds/SectionHeading";
import { DecisionBlock, FadeSection, StageIntro, StageLabel, ToolChips, Shot, ZoomShot } from "./CaseStudyParts";
import { CaseStudyMenuNav, type CaseStudyIndexSection } from "./CaseStudyMenuNav";

const INNER = "max-w-content mx-auto px-6 lg:px-12";

/** Marco común: barra, índice, tema del producto y pie. */
export function CaseShell({ title, theme, sections, children }: {
  title: string; theme: string; sections: Array<[id: string, label: string]>; children: ReactNode;
}) {
  const index: CaseStudyIndexSection[] = [
    ["inicio", "Inicio"], ...sections, ["aporte", "Mi aporte"], ["contacto-caso", "Contacto"],
  ].map(([id, label]) => ({ id, label, Icon: Info }));
  return (
    <div className="min-h-screen bg-surface transition-colors duration-300">
      <CaseStudyMenuNav title={title} sections={index} />
      <main id="main" tabIndex={-1} className={`${theme} outline-none`}>{children}</main>
      <footer className="py-6 bg-page border-t border-divider text-center">
        <p className="text-ink-body text-caption">© 2026 Sofía Álvarez. Diseñado por mí, implementado con Claude Code</p>
      </footer>
    </div>
  );
}

/** Dos columnas que se leen de a pares: hallazgo → respuesta, criterio → cambio. */
export function Rows({ head, items }: { head: [string, string]; items: Array<[string, string]> }) {
  return (
    <FadeSection>
      <table className="w-full border-collapse text-left text-body">
        <thead className="max-sm:sr-only">
          <tr>{head.map((h) => <th key={h} scope="col" className="eyebrow w-1/2 border-b border-line-strong pb-3 pr-6 text-ink-muted">{h}</th>)}</tr>
        </thead>
        <tbody>
          {items.map(([l, r]) => (
            <tr key={l} className="border-b border-divider max-sm:block max-sm:py-4">
              <td className="py-4 pr-6 align-top text-ink-body max-sm:block max-sm:p-0">{l}</td>
              <td className="py-4 align-top font-semibold text-ink max-sm:block max-sm:p-0 max-sm:pt-1">{r}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </FadeSection>
  );
}

/** Opción descartada y elegida. La elegida pesa más. */
export function Versus({ no, yes }: { no: [tag: string, title: string, text: string]; yes: [tag: string, title: string, text: string] }) {
  return (
    <FadeSection className="grid gap-4 md:grid-cols-[2fr_3fr]">
      <Card className="p-6 sm:p-8">
        <p className="eyebrow mb-6 text-ink-muted">{no[0]}</p>
        <h3 className="text-title-sm font-extrabold leading-snug text-ink">{no[1]}</h3>
        <p className="mt-2 text-body leading-normal text-ink-body">{no[2]}</p>
      </Card>
      <div className="rounded-card bg-action p-6 text-on-action sm:p-8">
        <p className="eyebrow mb-6">{yes[0]}</p>
        <h3 className="text-stat font-extrabold leading-snug">{yes[1]}</h3>
        <p className="mt-2 text-body-lg leading-normal">{yes[2]}</p>
      </div>
    </FadeSection>
  );
}

/** Tres ideas cortas, sin tarjeta: título y una línea. */
export function Terms({ items }: { items: Array<[string, string]> }) {
  return (
    <FadeSection>
      <dl className="grid gap-6 border-t border-line-strong pt-6 md:grid-cols-3 md:gap-8">
        {items.map(([t, d]) => (
          <div key={t}>
            <dt className="text-lead font-semibold text-ink">{t}</dt>
            <dd className="mt-1 text-body leading-normal text-ink-body">{d}</dd>
          </div>
        ))}
      </dl>
    </FadeSection>
  );
}

/** Colores de la marca, grandes y con su función, y la tipografía. */
export function IdentityBoard({ colors, type }: {
  colors: Array<{ hex: string; name: string; role: string; dark?: boolean }>; type: string;
}) {
  return (
    <FadeSection>
      <ul className="grid gap-4 sm:grid-flow-col sm:auto-cols-fr">
        {colors.map(({ hex, name, role, dark }) => (
          <li key={hex} style={{ backgroundColor: hex, color: dark ? "#111111" : "#FFFFFF" }}
            className="flex min-h-40 flex-col justify-between rounded-card border border-divider p-6">
            <p className="text-body font-semibold">{role}</p>
            <p className="text-caption">{name} · {hex}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-body text-ink-body"><strong className="font-semibold text-ink">Tipografía:</strong> {type}</p>
    </FadeSection>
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
export function Results({ title, lead, value, text, stats, proof }: {
  title: string; lead: string; value: string; text: string; stats: Array<{ val: string; unit: string }>;
  /** Certificado: va al lado del dato que respalda. */
  proof?: { src: string; alt: string };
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
            <p className="text-title font-extrabold leading-tight text-link sm:text-display sm:whitespace-nowrap">{value}</p>
            <p className="text-lead text-ink leading-snug max-w-sm">{text}</p>
            {proof && <ZoomShot {...proof} wide className="w-44 sm:ml-auto" />}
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

/** Una frase para recordar. Como mucho, dos por caso. */
export function Quote({ by, children }: { by?: string; children: ReactNode }) {
  return (
    <FadeSection>
      <blockquote className="rounded-card-featured bg-band text-white p-8 sm:p-12">
        <p className="text-title-sm sm:text-stat font-extrabold leading-snug max-w-measure">{children}</p>
        {by && <footer className="mt-4 text-body text-white/90">{by}</footer>}
      </blockquote>
    </FadeSection>
  );
}

/** La evidencia (`children`) la elige cada caso; cierra con una frase. */
export function ProblemSection({ title, lead, quote, by, children }: {
  title: string; lead: string; quote: string; by?: string; children: ReactNode;
}) {
  return (
    <section id="empatizar" className="py-16 md:py-24 scroll-mt-20 bg-page">
      <div className={`${INNER} space-y-10`}>
        <FadeSection>
          <StageLabel text="El problema" />
          <SectionTitle className="mb-4">{title}</SectionTitle>
          <p className="text-body-lg text-ink-body max-w-measure leading-normal">{lead}</p>
        </FadeSection>
        {children}
        <Quote by={by}>{quote}</Quote>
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

export function Reflection({ title, lead, cards, roadmap, alt }: {
  title: string; lead?: string; cards: Array<[string, string]>; roadmap?: string[]; alt?: boolean;
}) {
  return (
    <section id="reflexion" className={`py-16 md:py-20 scroll-mt-20 ${alt ? "bg-alt" : "bg-page"}`}>
      <div className={`${INNER} space-y-10`}>
        <FadeSection>
          <SectionTitle>{title}</SectionTitle>
          {lead && <p className="mt-4 text-body-lg text-ink-body max-w-measure leading-normal">{lead}</p>}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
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

/** Orden de los casos, el mismo de la home. */
const CASES: Array<[path: string, name: string]> = [
  ["/case-study/milestone", "Milestone"],
  ["/case-study/iupi", "IUPI"],
  ["/case-study/portfolio", "Portfolio Web"],
  ["/case-study/+bank", "Mas+ Bank"],
  ["/case-study/bookie", "Bookie"],
];

/** Pasa al proyecto anterior (izquierda) o al siguiente (derecha). El primero y el último muestran solo uno. */
export function CaseEnd() {
  const { pathname } = useLocation();
  const at = CASES.findIndex(([path]) => path === decodeURIComponent(pathname).replace(/\/$/, ""));
  const prev = at > 0 ? CASES[at - 1] : undefined;
  const next = at >= 0 ? CASES[at + 1] : undefined;
  const link =
    "group flex min-h-11 items-center gap-2 sm:gap-3 min-[360px]:whitespace-nowrap rounded-control py-2 transition-colors duration-(--duration-fast) " +
    "focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-link";
  const name = "block text-body-lg sm:text-title-sm font-semibold text-link group-hover:underline underline-offset-4";
  return (
    <nav aria-label="Otros proyectos" className="py-10 bg-page border-t border-divider">
      <Container>
        <div className="flex items-center justify-between gap-2 sm:gap-6">
          {prev && (
            <Link to={prev[0]} className={link}>
              <ArrowLeft aria-hidden="true" className="size-(--size-icon) shrink-0 text-link" />
              <span><span className="block text-caption text-ink-muted">Proyecto anterior</span> <span className={name}>{prev[1]}</span></span>
            </Link>
          )}
          {next && (
            <Link to={next[0]} className={`${link} ml-auto text-right`}>
              <span><span className="block text-caption text-ink-muted">Proyecto siguiente</span> <span className={name}>{next[1]}</span></span>
              <ArrowRight aria-hidden="true" className="size-(--size-icon) shrink-0 text-link" />
            </Link>
          )}
        </div>
      </Container>
    </nav>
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
