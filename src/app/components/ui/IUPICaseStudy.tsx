import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, ArrowRight,
  Users, Search, Lightbulb, Layers, CheckCircle,
  TrendingUp, Award, PenLine, Info, Route,
} from "lucide-react";
import { SiFigma, SiNotion, SiJira } from "react-icons/si";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyMenuNav, type CaseStudyIndexSection } from "./CaseStudyMenuNav";
import iupiPort from "../../../imports/iupi port.jpg";
import iupiExploracion from "../../../imports/iupi-exploracion.webp";
import iupiErrores from "../../../imports/iupi-errores.webp";
import iupiOnboarding from "../../../imports/iupi-onboarding.webp";
import iupiDashboard from "../../../imports/iupi-dashboard.webp";
import iupi1 from "../../../imports/IUPI1.svg";
import iupi2 from "../../../imports/IUPI2.svg";
import iupiCapital from "../../../imports/iupi-capital.webp";
import iupiMercado from "../../../imports/iupi-mercado.webp";
import iupiCripto from "../../../imports/iupi-cripto.webp";
import iupiComunidad from "../../../imports/iupi-comunidad.webp";
import iupiCertificado from "../../../imports/iupi-certificado.png";
import { Button } from "../ds/Button";
import { Container } from "../ds/Container";
import { SectionTitle, SectionLead } from "../ds/SectionHeading";
import { Card } from "../ds/Card";
import { FadeSection, ProcessStepper, StageLabel, ToolChips, ContributionSection } from "./CaseStudyParts";
import { scrollBehavior } from "../../utils/motion";
import { readableTextOn } from "../../utils/color";

/* ─── Pasos del proceso ─────────────────────────────────────────────────── */
interface Step {
  id: string; num: string; label: string;
  Icon: React.ElementType; color: string;
}
const STEPS: Step[] = [
  { id: "empatizar",  num: "01", label: "Empatizar",  Icon: Users,       color: "#025959" },
  { id: "definir",    num: "02", label: "Definir",    Icon: Search,      color: "#025959" },
  { id: "idear",      num: "03", label: "Idear",      Icon: Lightbulb,   color: "#FF8300" },
  { id: "prototipar", num: "04", label: "Prototipar", Icon: Layers,      color: "#025959" },
  { id: "prueba",     num: "05", label: "Prueba",     Icon: CheckCircle, color: "#FF8300" },
];

/* ─── Datos del proyecto ────────────────────────────────────────────────── */
const FUNCS = [
  { Icon: TrendingUp,   text: "Dashboard unificado de inversiones y cripto" },
  { Icon: CheckCircle,  text: "Onboarding adaptativo con perfil de riesgo" },
  { Icon: Layers,       text: "Simulador de ahorro e inversión interactivo" },
  { Icon: Users,        text: "Educación financiera integrada en el flujo" },
  { Icon: Award,        text: "Sistema de metas y seguimiento de progreso" },
];

const TOOL_NAMES = ["Figma", "Illustrator", "Photoshop", "Lápiz y Papel", "Notion", "Jira"];

/* ════════════════════════════════════════════════════════════
   HELPERS
════════════════════════════════════════════════════════════ */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

/* HeroCanvas removed — replaced by <CaseStudyHero /> */

/* ════════════════════════════════════════════════════════════
   ÍNDICE — para el menú hamburguesa compartido (CaseStudyMenuNav)
════════════════════════════════════════════════════════════ */
const INDEX_SECTIONS: CaseStudyIndexSection[] = [
  { id: "inicio",      label: "IUPI",         Icon: Info },
  { id: "resumen",     label: "El proyecto",  Icon: Info, navLabel: "El proyecto" },
  { id: "metodologia", label: "Metodología",  Icon: Route },
  ...STEPS.map((s, i) => ({ id: s.id, label: s.label, Icon: s.Icon, navLabel: i === 0 ? "Proceso" : undefined })),
  { id: "impacto",     label: "Impacto",      Icon: TrendingUp, navLabel: "Impacto" },
];

/* ════════════════════════════════════════════════════════════
   DIAGRAMA HORIZONTAL (stepper)
════════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════
   WIREFRAME CAROUSEL — todos los breakpoints
═══════════════════════════════════════════════════════════ */
interface WireframeItem { src: string; caption: string }

function WireframeCarousel({ items }: { items: WireframeItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveIdx(Math.max(0, Math.min(idx, items.length - 1)));
  };

  const scrollToIndex = (i: number) => {
    const clamped = Math.max(0, Math.min(i, items.length - 1));
    scrollRef.current?.scrollTo({ left: clamped * (scrollRef.current.clientWidth), behavior: scrollBehavior() });
    setActiveIdx(clamped);
  };

  const prev = () => scrollToIndex(activeIdx - 1);
  const next = () => scrollToIndex(activeIdx + 1);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft")  { e.preventDefault(); prev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  };

  const arrowBase =
    "absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-action";
  const arrowEnabled = "border border-line-strong bg-surface hover:bg-tint text-ink-body";
  const arrowDisabled = "opacity-30 pointer-events-none";

  return (
    <div className="relative" onKeyDown={handleKeyDown}>
      {/* Previous arrow */}
      <button
        onClick={prev}
        aria-label="Wireframe anterior"
        className={`${arrowBase} left-1 ${activeIdx === 0 ? arrowDisabled : arrowEnabled}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next arrow */}
      <button
        onClick={next}
        aria-label="Wireframe siguiente"
        className={`${arrowBase} right-1 ${activeIdx === items.length - 1 ? arrowDisabled : arrowEnabled}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Scrollable track */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        tabIndex={0}
        role="region"
        aria-label="Carrusel de wireframes (usá las flechas del teclado)"
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide mx-12"
        style={{ scrollBehavior: "smooth" }}
      >
        {items.map(({ src, caption }, i) => (
          <div
            key={caption}
            className="snap-center flex-shrink-0 w-full px-1"
            role="group"
            aria-label={`Wireframe ${i + 1} de ${items.length}: ${caption}`}
          >
            <div className="rounded-card overflow-hidden border border-divider bg-surface shadow-sm">
              <div className="w-full bg-tint flex items-center justify-center p-6">
                <img loading="lazy" decoding="async" src={src} alt={caption} className="w-full h-auto object-contain max-h-80 md:max-h-96" />
              </div>
              <div className="px-4 py-3 border-t border-divider">
                <p className="text-caption font-semibold text-ink-muted">{caption}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators + counter */}
      <div className="flex flex-col items-center gap-3 mt-4">
        <div className="flex items-center" aria-label="Navegación de wireframes">
          {items.map((_, i) => (
            /* Área táctil 36×44 px; el punto visible sigue siendo chico */
            <button
              key={i}
              aria-label={`Ir a wireframe ${i + 1}`}
              aria-current={activeIdx === i ? "true" : undefined}
              onClick={() => scrollToIndex(i)}
              className="w-9 h-11 flex items-center justify-center rounded-full"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  activeIdx === i
                    ? "w-6 h-2 bg-action"
                    : "w-2 h-2 bg-gray-400"
                }`}
              />
            </button>
          ))}
        </div>
        <p className="text-caption text-ink-muted" aria-live="polite">
          {activeIdx + 1} / {items.length}
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════════ */
export function IUPICaseStudy() {
  const navigate = useNavigate();

  /* El scroll al tope al entrar lo resuelve PageTransition (App.tsx) */

  return (
    <div className="min-h-screen bg-surface transition-colors duration-300">
      <CaseStudyMenuNav title="IUPI" sections={INDEX_SECTIONS} />
      <main id="main" tabIndex={-1} className="outline-none">

      {/* ══════════════════════════════════════════
          1. HERO
      ══════════════════════════════════════════ */}
      <div id="inicio">
        <CaseStudyHero
          badgeLabel="Caso de estudio · IUPI"
          titlePrefix="IUPI:"
          titleAccent="fintech de ahorro e inversión"
          description="Una experiencia fintech pensada para incluir financieramente a la población argentina: simple, segura y amigable, incluso en un contexto económico complejo."
          tags={["UX/UI Designer", "Fintech", "2024"]}
          image={iupiPort}
          imageAlt="Pantalla de la app IUPI"
          imageMobile1={iupi1}
          imageMobile2={iupi2}
          variant="phones"
        />
      </div>

      {/* ══════════════════════════════════════════
          2. DESCRIPCIÓN GENERAL + FICHA
      ══════════════════════════════════════════ */}
      <section id="resumen" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection>
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
              {/* Left: descripción + herramientas */}
              <div className="space-y-6">
                <SectionTitle>Ahorrar e invertir desde la billetera de todos los días</SectionTitle>
                <p className="text-body-lg text-ink-body leading-normal">
                  <strong className="font-semibold text-link">No Country</strong> es un programa
                  de simulación laboral que replica equipos de producto reales. En esta edición, el desafío
                  fue desarrollar un MVP completo para IUPI: una billetera digital para el mercado argentino
                  que permitiera a usuarios de distintos niveles de experiencia financiera ahorrar e invertir
                  en un entorno económico complejo.
                </p>
                <p className="text-body-lg text-ink-body leading-normal">
                  El equipo era multidisciplinario — front-end, back-end, QA, PM y diseño — trabajando con
                  metodología <strong className="font-semibold text-link">Agile/Scrum</strong>{" "}
                  durante 5 semanas, con Demo Day final ante el cliente.
                </p>
                <p className="text-body-lg text-ink-body leading-normal">
                  Mi rol cubrió desde la investigación de competencia hasta el handoff del prototipo
                  navegable en Figma: la capa completa de diseño UX/UI del producto.
                </p>
                <div className="pt-2">
                  <p className="text-caption eyebrow text-ink-muted mb-4">
                    Herramientas utilizadas
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <ToolChips names={TOOL_NAMES} />
                  </div>
                </div>
              </div>

              {/* Right: ficha del proyecto */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Rol",         value: "UX/UI Designer" },
                    { label: "Sector",      value: "Fintech · Ahorro e inversiones · Web app" },
                    { label: "Duración",    value: "5 semanas" },
                    { label: "Equipo",      value: "Multidisciplinario — 10 equipos en competencia" },
                    { label: "Validación",  value: "Heurísticas + principios de diseño validados por referentes oficiales" },
                  ].map(({ label, value }, idx) => (
                    <motion.div key={label}
                      initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
                      viewport={{ once:true }} transition={{ duration:.55, delay:idx*.08 }}
                      whileHover={{ y:-3, boxShadow:"0 8px 24px rgba(2,89,89,.12)" }}
                      className={`bg-surface rounded-card p-4 shadow-sm border border-divider transition-shadow ${label === "Validación" ? "col-span-2" : ""}`}
                    >
                      <p className="text-caption eyebrow text-ink-muted mb-1.5">{label}</p>
                      <p className="text-link text-caption font-semibold leading-snug">{value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          3. LOGRO STAR
      ══════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-page">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <FadeSection>
            <p className="eyebrow text-accent-text mb-6">
              ★ Logro del proyecto
            </p>
            <blockquote className="text-title-sm sm:text-stat lg:text-stat font-extrabold text-ink leading-snug mb-8">
              "Las billeteras que la gente usa todos los días no ofrecían inversión. En 5 semanas diseñamos un{" "}
              <span className="text-link">MVP</span> que integra ahorro, mercado de capitales y cripto en una sola app."
            </blockquote>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {[
                { label: "Situación",  desc: "Hackathon No Country: un brief para incluir financieramente a la población argentina en un contexto económico complejo" },
                { label: "Tarea",      desc: "Diseñar un MVP fintech de cero para ahorrar e invertir desde una sola plataforma" },
                { label: "Acción",     desc: "5 flujos críticos diseñados y validados con heurísticas de Nielsen" },
                { label: "Resultado",  desc: "Capital y cripto integrados en una sola app, presentada en el Demo Day" },
              ].map(({ label, desc }) => (
                <div key={label}
                  className="rounded-card bg-surface border border-line p-4 text-left"
                >
                  <span className="eyebrow text-accent-text"><span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full bg-brand-orange mr-1.5 align-middle" />{label}</span>
                  <p className="text-ink-body text-body mt-1 leading-snug">{desc}</p>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          4. DIAGRAMA DE PROCESO
      ══════════════════════════════════════════ */}
      <section id="metodologia" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection className="text-center mb-12">
            <SectionTitle>Mi proceso de diseño</SectionTitle>
            <p className="text-ink-muted mt-3 max-w-lg mx-auto">
              5 etapas iterativas para construir una solución centrada en el usuario.
              Clic en cada nodo para ir a esa sección.
            </p>
          </FadeSection>

          <FadeSection delay={.1}><ProcessStepper steps={STEPS} /></FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          5. EMPATIZAR
      ══════════════════════════════════════════ */}
      <section id="empatizar" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">

          {/* Narrativa */}
          <FadeSection className="mb-14">
            <StageLabel text="01 · Empatizar" />
            <SectionTitle className="mb-3">
              Las billeteras de uso diario no ofrecían inversión
            </SectionTitle>
            <p className="text-caption text-ink-muted mb-8 italic">
              Análisis competitivo · Definición del usuario objetivo · Detección del diferencial
            </p>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-14">
              <div className="space-y-5 text-body-lg text-ink-body leading-normal">
                <p>
                  El brief del cliente era ambicioso: incluir financieramente a la población argentina en un
                  contexto económico complejo, permitiendo a personas con distintos niveles de experiencia
                  <strong className="font-semibold text-link"> ahorrar e invertir desde una sola plataforma</strong>.
                </p>
                <p>
                  Analicé la competencia directa —{" "}
                  <strong className="font-semibold text-link">IOL Invertir</strong> y{" "}
                  <strong className="font-semibold text-link">Cocos Capital</strong> — y la indirecta:{" "}
                  Uala, Naranja X, Mercado Pago. El hallazgo fue que plataformas como Cocos ya combinaban
                  ambos mercados, pero con un enfoque orientado al mundo inversor.
                </p>
                <p>
                  Las billeteras virtuales de uso cotidiano — las que la gente usa para pagar, cobrar y
                  llevar registro — no ofrecían esa integración. El diferencial real de{" "}
                  <strong className="font-semibold text-link">IUPI</strong> era trasladar esa
                  capacidad al perfil de usuario de billetera: alguien que no se define como inversor, pero
                  que podría serlo si la experiencia fuera accesible.
                </p>
                <p>
                  El usuario objetivo tenía entre <strong className="font-semibold">18 y 50 años</strong>, ingresos regulares, y
                  quería superar las opciones tradicionales — plazo fijo, dólar — sin tener conocimiento
                  financiero avanzado.
                </p>
              </div>

              {/* Benchmark */}
              <FadeSection delay={0.15}>
                <h3 className="text-body font-semibold text-ink-body mb-4 eyebrow text-caption">
                  Benchmark competitivo
                </h3>
                <div tabIndex={0} role="region" aria-label="Tabla de benchmark de plataformas (desplazable)" className="overflow-x-auto rounded-card border border-divider shadow-sm">
                  <table className="w-full text-caption">
                    <thead>
                      <tr className="bg-action text-on-action">
                        <th className="px-4 py-3 text-left font-semibold rounded-tl-2xl">Plataforma</th>
                        <th className="px-4 py-3 text-center font-semibold">Tipo</th>
                        <th className="px-4 py-3 text-center font-semibold">Capitales</th>
                        <th className="px-4 py-3 text-center font-semibold rounded-tr-2xl">Cripto</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: "IOL Invertir",  tipo: "Directa",   cap: true,  cry: false, highlight: false },
                        { name: "Cocos Capital", tipo: "Directa",   cap: true,  cry: true,  highlight: false },
                        { name: "Mercado Pago",  tipo: "Indirecta", cap: false, cry: true,  highlight: false },
                        { name: "Uala",          tipo: "Indirecta", cap: false, cry: false, highlight: false },
                        { name: "Naranja X",     tipo: "Indirecta", cap: false, cry: false, highlight: false },
                        { name: "IUPI ★",        tipo: "Propuesta", cap: true,  cry: true,  highlight: true  },
                      ].map((row, i) => (
                        <motion.tr key={row.name}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.07, duration: 0.4 }}
                          className={`border-t border-divider ${
                            row.highlight
                              ? "bg-brand-orange/10 font-semibold"
                              : i % 2 === 0
                                ? "bg-surface"
                                : "bg-tint"
                          }`}
                        >
                          <td className={`px-4 py-3 font-semibold ${row.highlight ? "text-link" : "text-ink-body"}`}>
                            {row.name}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-caption font-semibold ${
                              row.tipo === "Directa"
                                ? "bg-action/10 text-link"
                                : row.tipo === "Propuesta"
                                ? "bg-brand-orange/15 text-ink"
                                : "bg-tint text-ink-body"
                            }`}>
                              {row.tipo}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center text-body-lg">
                            {row.cap
                              ? <span className="text-link font-semibold">✓</span>
                              : <span className="text-ink-muted">–</span>}
                          </td>
                          <td className="px-4 py-3 text-center text-body-lg">
                            {row.cry
                              ? <span className="text-link font-semibold">✓</span>
                              : <span className="text-ink-muted">–</span>}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-caption text-ink-muted italic">
                  Ninguna billetera de uso cotidiano integraba ambos ecosistemas — ese era el espacio de IUPI.
                </p>
              </FadeSection>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          6. DEFINIR
      ══════════════════════════════════════════ */}
      <section id="definir" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">

          {/* Texto */}
          <FadeSection className="mb-14">
            <StageLabel text="02 · Definir" />
            <SectionTitle className="mb-3">
              Dos ecosistemas, una sola app — sin confundir al usuario
            </SectionTitle>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-14 mt-6">
              <p className="text-body-lg text-ink-body leading-normal">
                El principal desafío arquitectónico fue integrar dos mundos con lógicas radicalmente
                distintas. El{" "}
                <strong className="font-semibold text-link">mercado de capitales</strong> y el{" "}
                <strong className="font-semibold text-link">mercado cripto</strong> tienen horarios de operación
                diferentes, instrumentos distintos y perfiles de riesgo propios.
              </p>
              <p className="text-body-lg text-ink-body leading-normal">
                Mapeé los flujos críticos del MVP: registro, onboarding tipo wizard con perfil de riesgo,
                dashboard personalizado con objetivos, gestión de inversiones y comunidad/noticias
                financieras. Cada pantalla debía responder a cómo piensa y actúa un usuario sin
                experiencia financiera avanzada.
              </p>
            </div>
          </FadeSection>

          {/* Diagrama IA */}
          <FadeSection delay={0.1}>
            <p className="text-caption eyebrow text-ink-muted mb-8 text-center">
              Arquitectura de la información · MVP IUPI
            </p>

            {/* Raíz */}
            <div className="flex justify-center mb-0">
              <motion.div
                initial={{ opacity: 0, y: -16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5 }}
                className="bg-action text-on-action px-8 py-3 rounded-card shadow-lg font-semibold text-body-lg tracking-wide"
              >
                App IUPI
              </motion.div>
            </div>

            {/* Línea vertical desde raíz */}
            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-action/20" />
            </div>

            {/* Línea horizontal */}
            <div className="relative flex justify-center mb-0">
              <div className="absolute top-0 left-[10%] right-[10%] h-0.5 bg-action/20" />
            </div>

            {/* Nodos principales */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-8">
              {[
                {
                  num: "01", label: "Registro", icon: Users, accent: false,
                  children: ["Email / Teléfono", "Verificación OTP", "KYC básico"],
                },
                {
                  num: "02", label: "Onboarding", icon: Layers, accent: false,
                  children: ["Wizard paso a paso", "Perfil de riesgo", "Tutorial interactivo"],
                },
                {
                  num: "03", label: "Dashboard", icon: TrendingUp, accent: false,
                  children: ["Resumen portafolio", "Objetivos de ahorro", "Actividad reciente"],
                },
                {
                  num: "04", label: "Inversiones", icon: Award, accent: true,
                  children: ["Mercado de capitales", "Mercado cripto", "Simulador"],
                },
                {
                  num: "05", label: "Comunidad", icon: Search, accent: false,
                  children: ["Noticias financieras", "Educación integrada", "Tips"],
                },
              ].map(({ num, label, icon: Icon, accent, children }, i) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.09 }}
                  className="flex flex-col"
                >
                  {/* Línea desde horizontal hacia nodo */}
                  <div className="flex justify-center mb-1">
                    <div className="w-0.5 h-5 bg-action/20" />
                  </div>

                  {/* Cabecera del nodo */}
                  <div className={`rounded-t-2xl px-4 py-3 flex items-center gap-2 ${
                    accent
                      ? "bg-brand-orange text-on-orange"
                      : "bg-action text-on-action"
                  }`}>
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="font-semibold text-caption leading-tight">{label}</span>
                  </div>

                  {/* Sub-ítems */}
                  <div className="flex-1 bg-surface rounded-b-2xl border border-t-0 border-divider shadow-sm overflow-hidden">
                    {children.map((child, ci) => (
                      <div key={child}
                        className={`px-4 py-2.5 text-caption text-ink-body leading-snug flex items-center gap-2 ${
                          ci < children.length - 1 ? "border-b border-divider" : ""
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          accent ? "bg-brand-orange/60" : "bg-action/20"
                        }`} />
                        {child}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-caption text-ink-muted italic text-center">
              El nodo Inversiones (naranja) concentra la propuesta diferencial: capitales + cripto en un solo lugar.
            </p>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          7. IDEAR
      ══════════════════════════════════════════ */}
      <section id="idear" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">

          {/* Header */}
          <FadeSection className="mb-12">
            <StageLabel text="03 · Idear — Ideación" />
            <SectionTitle className="mb-6">
              Identidad que transmite confianza sin frialdad bancaria
            </SectionTitle>
            <div className="grid md:grid-cols-2 gap-6 text-ink-body leading-normal">
              <p>
                Con la arquitectura definida, diseñé la identidad visual de IUPI desde cero — paleta,
                tipografía, logo e íconos. El desafío era transmitir solidez y confianza sin caer en
                la estética fría y distante de la banca tradicional. La paleta azul marino + acento
                ámbar/dorado comunica estabilidad financiera con energía.
              </p>
              <p>
                El sistema de componentes en Figma se construyó con lógica atómica — componentes
                reutilizables que funcionaran tanto para la sección <strong className="font-semibold text-ink">Capital</strong> (tono más formal)
                como para la sección <strong className="font-semibold text-ink">Cripto</strong> (tono más dinámico), manteniendo coherencia
                de marca en ambos mundos.
              </p>
            </div>
          </FadeSection>

          {/* Brand Identity Visualization */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* ── Paleta de color ── */}
            <FadeSection delay={0.1}>
              <div className="rounded-card-featured border border-divider bg-tint p-6 shadow-sm h-full">
                <p className="eyebrow text-link mb-5">
                  Paleta de color
                </p>

                {/* Primary swatches */}
                <div className="flex gap-3 mb-4">
                  {[
                    { hex: "#0D1F3C", name: "Navy", role: "Primario" },
                    { hex: "#F5A623", name: "Ámbar", role: "Acento" },
                    { hex: "#1A3560", name: "Navy Mid", role: "Secundario" },
                  ].map(({ hex, name, role }) => (
                    <motion.div
                      key={hex}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="flex-1 flex flex-col gap-2"
                    >
                      <div
                        className="w-full h-16 rounded-card shadow-md"
                        style={{ backgroundColor: hex }}
                      />
                      <p className="text-caption font-semibold text-ink">{name}</p>
                      <p className="text-caption font-mono text-ink-muted">{hex}</p>
                      <p className="text-caption text-ink-muted">{role}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Neutral swatches */}
                <div className="flex gap-2 mt-2">
                  {[
                    { hex: "#F7F8FA", name: "Surface" },
                    { hex: "#E2E8F0", name: "Border" },
                    { hex: "#64748B", name: "Muted" },
                    { hex: "#FFFFFF", name: "White" },
                  ].map(({ hex, name }) => (
                    <motion.div
                      key={hex}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35 }}
                      className="flex-1 flex flex-col gap-1"
                    >
                      <div
                        className="w-full h-8 rounded-inner border border-divider"
                        style={{ backgroundColor: hex }}
                      />
                      <p className="text-caption text-center text-ink-muted">{name}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Gradient preview */}
                <div
                  className="mt-5 h-12 rounded-card shadow-inner"
                  style={{ background: "linear-gradient(135deg, #0D1F3C 0%, #1A3560 55%, #F5A623 100%)" }}
                />
                <p className="mt-2 text-caption text-center text-ink-muted italic">
                  Gradiente de marca — Navy → Ámbar
                </p>
              </div>
            </FadeSection>

            {/* ── Tipografía ── */}
            <FadeSection delay={0.2}>
              <div className="rounded-card-featured border border-divider bg-tint p-6 shadow-sm h-full">
                <p className="eyebrow text-link mb-5">
                  Tipografía
                </p>

                <div className="space-y-5">
                  {/* Display */}
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="border-l-4 border-[#F5A623] pl-4"
                  >
                    <p className="eyebrow text-ink-muted mb-1">Display — H1</p>
                    <p className="text-stat font-extrabold tracking-tight text-ink leading-none">IUPI</p>
                    <p className="text-caption font-mono text-ink-muted mt-1">Inter · 700 · 48px · −0.02em</p>
                  </motion.div>

                  {/* Heading */}
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="border-l-4 border-[#0D1F3C] pl-4"
                  >
                    <p className="eyebrow text-ink-muted mb-1">Heading — H2</p>
                    <p className="text-title-sm font-semibold text-ink">Tu dinero, tu futuro</p>
                    <p className="text-caption font-mono text-ink-muted mt-1">Inter · 600 · 28px · −0.01em</p>
                  </motion.div>

                  {/* Body */}
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.16 }}
                    className="border-l-4 border-divider pl-4"
                  >
                    <p className="eyebrow text-ink-muted mb-1">Body</p>
                    <p className="text-caption text-ink-body leading-normal">
                      Inversiones en pesos, dólares y cripto desde un solo lugar.
                    </p>
                    <p className="text-caption font-mono text-ink-muted mt-1">Inter · 400 · 16px · 1.6 lh</p>
                  </motion.div>

                  {/* Caption */}
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.24 }}
                    className="border-l-4 border-divider pl-4"
                  >
                    <p className="eyebrow text-ink-muted mb-1">Caption / Label</p>
                    <p className="eyebrow text-ink-muted">RENDIMIENTO ANUAL ESTIMADO</p>
                    <p className="text-caption font-mono text-ink-muted mt-1">Inter · 600 · 11px · 0.08em</p>
                  </motion.div>
                </div>
              </div>
            </FadeSection>

            {/* ── Atomic Design System card ── */}
            <FadeSection delay={0.3} className="md:col-span-2">
              <div className="rounded-card-featured border border-divider bg-tint p-6 shadow-sm">
                <p className="eyebrow text-link mb-5">
                  Sistema de componentes · Figma Atomic Design
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    {
                      level: "Átomos",
                      color: "#0D1F3C",
                      items: ["Botones", "Inputs", "Iconos", "Badges"],
                    },
                    {
                      level: "Moléculas",
                      color: "#1A3560",
                      items: ["Cards inversión", "Form groups", "Nav items", "Alerts"],
                    },
                    {
                      level: "Organismos",
                      color: "#F5A623",
                      textDark: true,
                      items: ["Dashboard widget", "Onboarding step", "Portfolio list", "Bottom tab"],
                    },
                    {
                      level: "Templates",
                      color: "#025959",
                      items: ["Pantalla Capital", "Pantalla Cripto", "Perfil usuario", "Notificaciones"],
                    },
                  ].map(({ level, color, items, textDark }, i) => (
                    <motion.div
                      key={level}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="rounded-card overflow-hidden shadow-sm"
                    >
                      <div
                        className="px-4 py-3"
                        style={{ backgroundColor: color }}
                      >
                        <p className={`eyebrow ${textDark ? "text-black" : "text-white"}`}>
                          {level}
                        </p>
                      </div>
                      <div className="bg-surface px-4 py-3 space-y-1.5">
                        {items.map((item) => (
                          <div key={item} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-divider flex-shrink-0" />
                            <p className="text-caption text-ink-body">{item}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <p className="mt-5 text-caption text-ink-muted italic text-center">
                  Los componentes atómicos garantizan coherencia visual entre la sección Capital (azul marino) y Cripto (ámbar/dorado).
                </p>
              </div>
            </FadeSection>

          </div>

          {/* ── Pantallas en baja ── */}
          <FadeSection className="mt-16">
            <div className="mb-10">
              <p className="eyebrow text-link mb-3">
                De la idea al producto — Pantallas en baja
              </p>
              <h3 className="text-title-sm font-semibold text-ink mb-4">
                De la idea al producto
              </h3>
              <p className="text-ink-body leading-normal max-w-3xl">
                Antes de pasar al alta fidelidad, las decisiones de flujo y arquitectura se pensaron
                en papel y en wireframes en baja — sin color ni detalle visual, para enfocarse en
                la estructura y la lógica de navegación.
              </p>
            </div>

            {(() => {
              const wireframes: WireframeItem[] = [
                { src: iupiExploracion,  caption: "Exploración inicial — flujos generales" },
                { src: iupiErrores,      caption: "Estados de error y confirmaciones"      },
                { src: iupiOnboarding,   caption: "Pantallas de onboarding"                },
                { src: iupiDashboard,    caption: "Dashboard principal"                    },
                { src: iupiCapital,      caption: "Flujo de inversión en Capital"          },
                { src: iupiMercado,      caption: "Detalle de instrumentos"                },
                { src: iupiCripto,       caption: "Sección Cripto — flujos y navegación"   },
                { src: iupiComunidad,    caption: "Pantalla de comunidad de inversores"    },
              ];
              return (
                /* Carrusel horizontal — todos los breakpoints */
                <WireframeCarousel items={wireframes} />
              );
            })()}
          </FadeSection>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          8. PROTOTIPAR
      ══════════════════════════════════════════ */}
      <section id="prototipar" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">

          {/* ── Bloque principal: texto + diagrama de flujo ── */}
          <FadeSection className="mb-16">
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">

              {/* Texto */}
              <div>
                <StageLabel text="04 · Prototipar — Resultados" />
                <SectionTitle className="mb-5">
                  5 flujos críticos. Un MVP listo para Dev.
                </SectionTitle>
                <div className="space-y-4 text-ink-body leading-normal">
                  <p>
                    Construí el prototipo navegable en Figma cubriendo los flujos críticos acordados
                    con el equipo de producto y el Product Owner de No Country: registro, onboarding,
                    dashboard general, sección de mercado de capitales y sección de mercado cripto —
                    cada una con su propia lógica de navegación y visualización de datos.
                  </p>
                  <p>
                    Todas las pantallas se entregaron con el tag{" "}
                    <span className="font-semibold text-link">"Ready for dev"</span>{" "}
                    en Figma, junto a las especificaciones de handoff para el equipo de front-end.
                    El sistema de componentes atómicos facilitó la consistencia y redujo el tiempo
                    de implementación.
                  </p>
                </div>
              </div>

              {/* Diagrama de flujo del prototipo */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-card-featured border border-divider bg-surface p-6 shadow-sm"
              >
                <p className="eyebrow text-link mb-5">
                  Flujo del prototipo navegable
                </p>

                {/* Nodo raíz */}
                <div className="flex justify-center mb-2">
                  <div className="bg-[#0D1F3C] text-white text-caption font-semibold px-5 py-2.5 rounded-card shadow-md tracking-wide">
                    App IUPI
                  </div>
                </div>
                <div className="flex justify-center mb-0">
                  <div className="w-0.5 h-5 bg-divider" />
                </div>

                {/* Flujos principales */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      num: "01", label: "Registro", color: "#025959",
                      steps: ["Email / Teléfono", "Verificación OTP", "KYC básico"],
                      tag: null,
                    },
                    {
                      num: "02", label: "Onboarding", color: "#025959",
                      steps: ["Perfil de riesgo", "Tutorial interactivo", "Meta inicial"],
                      tag: null,
                    },
                    {
                      num: "03", label: "Dashboard", color: "#025959",
                      steps: ["Resumen portafolio", "Mis metas", "Actividad reciente"],
                      tag: null,
                    },
                    {
                      num: "04", label: "Mercados", color: "#F5A623",
                      steps: ["Capital · Cripto", "Detalle instrumento", "Simulador"],
                      tag: "MVP crítico",
                    },
                  ].map(({ num, label, color, steps, tag }, i) => (
                    <motion.div
                      key={num}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="rounded-card overflow-hidden shadow-sm border border-divider"
                    >
                      {/* Cabecera */}
                      <div className="px-3 py-2.5 flex items-center justify-between" style={{ backgroundColor: color, color: readableTextOn(color) }}>
                        <div className="flex items-center gap-1.5">
                          <span className="text-caption font-mono">{num}</span>
                          <span className="text-caption font-semibold">{label}</span>
                        </div>
                        {tag && (
                          <span className="text-caption font-semibold bg-white/30 px-1.5 py-0.5 rounded-full">
                            {tag}
                          </span>
                        )}
                      </div>
                      {/* Pasos */}
                      <div className="bg-surface divide-y divide-gray-100">
                        {steps.map((step) => (
                          <div key={step} className="flex items-center gap-2 px-3 py-2">
                            <CheckCircle className="w-3 h-3 text-link flex-shrink-0" />
                            <span className="text-caption text-ink-body">{step}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tag Ready for dev */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-action/10 border border-line">
                    <CheckCircle className="w-3.5 h-3.5 text-link" />
                    <span className="text-caption font-semibold text-link">Ready for dev · 5 flujos entregados</span>
                  </span>
                </div>
              </motion.div>
            </div>
          </FadeSection>

          {/* ── Prototipo embebido ── */}
          <FadeSection className="mb-16" delay={0.1}>
            {/* Desktop: iframe embed */}
            <div className="hidden md:block rounded-card-featured overflow-hidden border border-divider shadow-xl bg-surface">
              <div className="px-6 py-4 border-b border-divider flex items-center gap-3">
                <SiFigma aria-hidden="true" className="w-4 h-4 text-[#F24E1E]" />
                <p className="text-caption font-semibold text-ink-body">
                  Prototipo navegable — IUPI · H4-03 Fintech
                </p>
                <span className="ml-auto text-caption font-semibold bg-action/10 text-link px-2.5 py-1 rounded-full">
                  Figma Embed
                </span>
              </div>
              <div className="w-full aspect-video">
                <iframe loading="lazy"
                  style={{ border: "none" }}
                  className="w-full h-full"
                  src="https://embed.figma.com/proto/l5F2V6tPaMkSCUYLInM8rQ/H4-03-Fintech?node-id=18-72&p=f&viewport=1365%2C4004%2C0.19&scaling=scale-down&content-scaling=responsive&starting-point-node-id=94%3A341&show-proto-sidebar=1&page-id=0%3A1&embed-host=share"
                  allowFullScreen
                  title="Prototipo IUPI en Figma"
                />
              </div>
            </div>
            {/* Mobile: CTA button */}
            <div className="md:hidden flex flex-col items-center justify-center gap-4 p-10 rounded-card-featured border border-divider bg-tint">
              <SiFigma aria-hidden="true" className="w-8 h-8 text-[#F24E1E]" />
              <p className="text-caption font-semibold text-ink-body text-center">
                Prototipo navegable — IUPI · H4-03 Fintech
              </p>
              <Button href="https://www.figma.com/proto/l5F2V6tPaMkSCUYLInM8rQ/H4-03-Fintech?node-id=18-72" target="_blank" rel="noopener noreferrer">
                Ver prototipo en Figma →
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </Button>
            </div>
          </FadeSection>

          {/* ── Funcionalidades + Demo Day ── */}
          <FadeSection delay={0.15}>
            <div className="grid md:grid-cols-2 gap-8 items-start">

              {/* Funcionalidades finales */}
              <div>
                <h3 className="text-lead font-semibold text-ink mb-5">
                  Funcionalidades finales
                </h3>
                <ul className="space-y-3">
                  {FUNCS.map(({ Icon, text }, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      className="flex items-center gap-3 text-ink-body"
                    >
                      <div className="w-8 h-8 rounded-inner bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-accent-text" />
                      </div>
                      {text}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Demo Day card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="p-6 rounded-card-featured bg-brand-teal/10 to-[#FF8300]/10 dark:from-brand-teal/20/15 border border-line"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-inner bg-brand-orange/15 flex items-center justify-center">
                    <Award className="w-5 h-5 text-accent-text" />
                  </div>
                  <h4 className="font-semibold text-ink text-body-lg">Demo Day · No Country</h4>
                </div>
                <p className="text-ink-body text-caption leading-normal">
                  IUPI fue presentado exitosamente ante un panel de evaluadores de la industria fintech,
                  recibiendo feedback positivo por la claridad del flujo y la propuesta de valor.
                </p>
              </motion.div>

            </div>
          </FadeSection>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          9. PRUEBA
      ══════════════════════════════════════════ */}
      <section id="prueba" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">

          {/* Header + narrativa */}
          <FadeSection className="mb-12">
            <StageLabel text="05 · Prueba — Validación" />
            <SectionTitle className="mb-6">
              Sin usuarios reales, las heurísticas recortaron el onboarding
            </SectionTitle>
            <div className="grid md:grid-cols-2 gap-6 text-ink-body leading-normal">
              <p>
                Sin usuarios reales disponibles en el marco del hackathon, la validación se realizó
                mediante las <strong className="font-semibold text-ink">heurísticas de Nielsen</strong> — visibilidad del estado del sistema,
                control del usuario, consistencia, prevención de errores y diseño minimalista —
                aplicadas sobre cada pantalla del prototipo.
              </p>
              <p>
                El equipo realizó revisiones cruzadas de los flujos y se iteró sobre los puntos de
                fricción detectados: principalmente en el <strong className="font-semibold text-ink">onboarding</strong> (reducir la cantidad de
                pasos sin perder el perfil de riesgo) y en la transición entre la sección Capital
                y la sección Cripto. El MVP fue presentado en el Demo Day ante el cliente.
              </p>
            </div>
          </FadeSection>

          {/* Tabla heurística */}
          <FadeSection className="mb-16" delay={0.1}>
            <div className="rounded-card-featured border border-divider bg-tint overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-divider flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-link" />
                <p className="eyebrow text-link">
                  Cuadro de validación — 10 heurísticas de Nielsen aplicadas a IUPI
                </p>
              </div>
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabla de evaluación heurística (desplazable)">
                <table className="w-full text-caption">
                  <thead>
                    <tr className="border-b border-divider">
                      <th className="text-left px-6 py-3 eyebrow text-ink-muted w-6">#</th>
                      <th className="text-left px-4 py-3 eyebrow text-ink-muted">Heurística</th>
                      <th className="text-left px-4 py-3 eyebrow text-ink-muted">Aplicación en IUPI</th>
                      <th className="text-left px-4 py-3 eyebrow text-ink-muted">Hallazgo / Iteración</th>
                      <th className="text-center px-4 py-3 eyebrow text-ink-muted">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        num: "01",
                        h: "Visibilidad del estado del sistema",
                        app: "Indicadores de progreso en onboarding y estados de carga en transacciones",
                        find: "Se añadió skeleton loader y barra de progreso en el wizard de registro",
                        ok: true,
                      },
                      {
                        num: "02",
                        h: "Coincidencia sistema / mundo real",
                        app: "Terminología financiera adaptada al usuario sin experiencia (\"invertir\" vs \"operar\")",
                        find: "Se simplificaron las etiquetas de la sección Capital para mayor claridad",
                        ok: true,
                      },
                      {
                        num: "03",
                        h: "Control y libertad del usuario",
                        app: "Botón de retroceso claro en cada paso del onboarding y flujos de inversión",
                        find: "Sin iteración necesaria — presente desde el wireframe inicial",
                        ok: true,
                      },
                      {
                        num: "04",
                        h: "Consistencia y estándares",
                        app: "Sistema de componentes atómico garantiza consistencia entre Capital y Cripto",
                        find: "Se unificaron estilos de cards entre las dos secciones de mercado",
                        ok: true,
                      },
                      {
                        num: "05",
                        h: "Prevención de errores",
                        app: "Confirmaciones antes de ejecutar operaciones y validación en tiempo real",
                        find: "Se añadió pantalla de confirmación previa con resumen de la operación",
                        ok: true,
                      },
                      {
                        num: "06",
                        h: "Reconocer antes que recordar",
                        app: "Accesos directos en el dashboard a los flujos más usados",
                        find: "Se incorporó acceso rápido a \"Mis inversiones\" desde el home",
                        ok: true,
                      },
                      {
                        num: "07",
                        h: "Flexibilidad y eficiencia",
                        app: "Onboarding abreviable para usuarios con experiencia previa",
                        find: "Priorizado para V2 — el hackathon priorizó el perfil de riesgo completo",
                        ok: false,
                      },
                      {
                        num: "08",
                        h: "Diseño estético y minimalista",
                        app: "Interfaz limpia, sin elementos decorativos que compitan con los datos",
                        find: "Sin iteración — aplicado desde la identidad visual inicial",
                        ok: true,
                      },
                      {
                        num: "09",
                        h: "Ayuda a reconocer y recuperarse de errores",
                        app: "Mensajes de error claros con acción sugerida en formularios y transacciones",
                        find: "Se redactaron los estados de error con lenguaje accionable",
                        ok: true,
                      },
                      {
                        num: "10",
                        h: "Ayuda y documentación",
                        app: "Tooltips y sección educativa integrada en el flujo de inversión",
                        find: "Se incorporó educación contextual dentro del flujo de mercado de capitales",
                        ok: true,
                      },
                    ].map(({ num, h, app, find, ok }, i) => (
                      <motion.tr
                        key={num}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.05 }}
                        className={`border-b border-divider last:border-0 ${
                          i % 2 === 0 ? "bg-surface" : "bg-tint/80"
                        }`}
                      >
                        <td className="px-6 py-3.5">
                          <span className="text-caption font-mono text-ink-muted">{num}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-caption font-semibold text-ink-body">{h}</span>
                        </td>
                        <td className="px-4 py-3.5 text-caption text-ink-muted max-w-xs">{app}</td>
                        <td className="px-4 py-3.5 text-caption text-ink-muted max-w-xs">{find}</td>
                        <td className="px-4 py-3.5 text-center">
                          {ok ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-tint text-success text-caption font-semibold">
                              <CheckCircle className="w-3 h-3" /> Resuelto
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-tint text-warning text-caption font-semibold">
                              ⟳ V2
                            </span>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeSection>

          {/* Decisión descartada */}
          <FadeSection className="mt-12" delay={0.1}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">Lo que dejamos para V2, y por qué</h3>
            <div className="grid md:grid-cols-2 gap-5">
              <Card className="p-6">
                <p className="eyebrow text-ink-muted mb-2">Postergado · heurística 7</p>
                <p className="text-lead font-semibold text-ink mb-2">Onboarding abreviable</p>
                <p className="text-ink-body text-body leading-normal">
                  Un camino corto para quien ya tiene experiencia previa, en línea con “flexibilidad y eficiencia de uso”.
                </p>
              </Card>
              <Card border="strong" className="p-6">
                <p className="eyebrow text-accent-text mb-2">Elegido · MVP del hackathon</p>
                <p className="text-lead font-semibold text-ink mb-2">Perfil de riesgo completo para todos</p>
                <p className="text-ink-body text-body leading-normal">
                  El hackathon priorizó el perfil de riesgo completo, así que la versión abreviada quedó para V2.
                </p>
              </Card>
            </div>
          </FadeSection>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          10. IMPACTO (card sobre fondo neutro)
      ══════════════════════════════════════════ */}
      <section id="impacto" className="py-16 md:py-20 bg-page scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <FadeSection>
            <Card className="px-8 py-12 md:px-14 md:py-14 text-center">
              <TrendingUp aria-hidden="true" className="w-12 h-12 text-link mx-auto mb-6" />
              <SectionTitle className="mb-5">El impacto del proyecto</SectionTitle>
              <p className="text-lead text-ink-body leading-normal mb-10 max-w-2xl mx-auto">
                IUPI demostró que es posible diseñar una experiencia financiera inclusiva sin sacrificar
                potencia funcional. En 5 semanas logramos un MVP completo con flujos validados por heurísticas.
              </p>
              <blockquote className="border-l-4 border-brand-orange pl-6 text-left max-w-xl mx-auto">
                <p className="text-ink-body italic leading-normal text-body-lg">
                  "El diseño no solo hace las cosas bonitas — las hace accesibles para quienes antes no tenían acceso."
                </p>
                <footer className="mt-3 text-ink-muted text-caption">— Reflexión del equipo IUPI</footer>
              </blockquote>
            </Card>
          </FadeSection>
        </div>
      </section>

            <ContributionSection items={[
        { term: "Research", desc: "Análisis de competencia directa (IOL Invertir, Cocos Capital) e indirecta (Ualá, Naranja X, Mercado Pago) y detección del diferencial." },
        { term: "Arquitectura", desc: "Dos ecosistemas, Capital y Cripto, dentro de una sola app sin confundir al usuario." },
        { term: "Identidad", desc: "Sistema visual que transmite confianza sin la frialdad de la banca tradicional." },
        { term: "Flujos y prototipo", desc: "5 flujos críticos y un MVP listo para entregar a desarrollo." },
        { term: "Validación", desc: "Heurísticas de Nielsen sobre cada pantalla, revisiones cruzadas con el equipo y presentación en el Demo Day." },
      ]} />

      {/* ══════════════════════════════════════════
          CONTACT CTA
      ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-page py-16 md:py-24">
        <Container size="narrow" layered className="text-center">
          <FadeSection className="space-y-8">
            <div className="space-y-4">
              <p className="eyebrow text-accent-text">¿Siguiente paso?</p>
              <SectionTitle>
                ¿Querés trabajar conmigo? <span className="text-link">Escribime.</span>
              </SectionTitle>
            </div>
            <Button size="xl" className="py-4"
              onClick={() => navigate("/", { state: { section: "contact" } })}
              data-ga-action="contact_click"
              data-ga-method="case_cta"
              data-ga-category="CTA"
              data-ga-label="Contactar - IUPI">
              Ir a contacto
            </Button>
          </FadeSection>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          11. CERTIFICADO
      ══════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-page">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <FadeSection className="mb-10">
            <SectionTitle>Certificado de participación</SectionTitle>
          </FadeSection>
          <FadeSection delay={.15}>
            <motion.div
              whileHover={{ scale:1.03, boxShadow:"0 24px 60px rgba(2,89,89,.18)" }}
              transition={{ duration:.4, ease:[.22,1,.36,1] }}
              className="rounded-card-featured overflow-hidden shadow-2xl mb-8 cursor-zoom-in mx-auto max-w-xl"
            >
              <img loading="lazy" decoding="async" src={iupiCertificado} alt="Certificado No Country — IUPI" className="w-full h-auto object-contain" />
            </motion.div>
            <div className="flex items-center justify-center gap-3 mb-3">
              <Award className="w-5 h-5 text-accent-text" />
              <h3 className="font-semibold text-ink">No Country · Hackathon 2025</h3>
            </div>
            <p className="text-ink-body leading-normal max-w-lg mx-auto">
              Reconocimiento por participación como{" "}
              <strong className="font-semibold text-link">UX/UI Designer</strong> en el proyecto
              IUPI — ahorro e inversiones para el mercado argentino. Enero 2025.
            </p>
          </FadeSection>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          NAVEGACIÓN
      ══════════════════════════════════════════ */}
      <section className="py-10 bg-page border-t border-divider">
        <Container>
          <FadeSection>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button variant="neutral" size="md" onClick={() => navigate("/")}>
                <ArrowLeft aria-hidden="true" className="size-(--size-icon)" />
                Volver al portfolio
              </Button>
              <Button variant="secondary" size="md" onClick={() => navigate("/case-study/portfolio")}>
                Ver Portfolio Web
                <ArrowRight aria-hidden="true" className="size-(--size-icon)" />
              </Button>
            </div>
          </FadeSection>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      </main>
      <footer className="py-6 bg-page border-t border-divider text-center">
        <p className="text-ink-body text-caption">
          © 2026 Sofía Álvarez. Diseñado por mí, implementado con Claude Code
        </p>
      </footer>
    </div>
  );
}

