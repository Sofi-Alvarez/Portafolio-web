/**
 * MilestoneCaseStudy — case study de Milestone.
 * Header sticky con menú (índice del caso de estudio + navegación general)
 * y barra de progreso de lectura. Cada etapa del proceso (Discover, Define,
 * Ideate, Prototipar, Testing) usa un explorador con stepper horizontal
 * que filtra entre sus distintas vistas.
 */
import { ElementType } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, ArrowRight, ExternalLink,
  Users, Search, Lightbulb, Layers, CheckCircle,
  Info, Compass, Route,
} from "lucide-react";
import { MilestoneDiscoverExplorer } from "./MilestoneDiscoverExplorer";
import { MilestoneDefineExplorer } from "./MilestoneDefineExplorer";
import { MilestoneIdeateExplorer } from "./MilestoneIdeateExplorer";
import { MilestonePrototypeExplorer } from "./MilestonePrototypeExplorer";
import { MilestoneTestingExplorer } from "./MilestoneTestingExplorer";
import { useTheme } from "../../contexts/ThemeContext";
import { CaseStudyMenuNav } from "./CaseStudyMenuNav";
import { Button } from "../ds/Button";
import { Chip } from "../ds/Chip";
import { Container } from "../ds/Container";
import { Card } from "../ds/Card";
import { Alert } from "../ds/Alert";
import { SectionTitle, SectionLead } from "../ds/SectionHeading";
import { skyStars } from "../Projects";
import { ToolGlyph } from "./ToolGlyph";
import { scrollBehavior } from "../../utils/motion";

const MILESTONE_APP_URL = "https://milestone-cc9af.web.app/";

/* ─── Steps (nav de proceso, 5 etapas) ── */
interface Step { id: string; num: string; label: string; Icon: ElementType; }
const STEPS: Step[] = [
  { id: "empatizar",  num: "01", label: "Discover",   Icon: Users },
  { id: "definir",    num: "02", label: "Define",     Icon: Search },
  { id: "idear",      num: "03", label: "Ideate",     Icon: Lightbulb },
  { id: "prototipar", num: "04", label: "Prototype", Icon: Layers },
  { id: "prueba",     num: "05", label: "Testing",    Icon: CheckCircle },
];

/* ─── Índice completo — secciones para el sheet ── */
interface IndexSection { id: string; label: string; Icon: ElementType; }
const INDEX_SECTIONS: IndexSection[] = [
  { id: "inicio",      label: "Portada",        Icon: Info },
  { id: "resumen",     label: "El proyecto",    Icon: Info },
  { id: "resultados",  label: "Resultados",     Icon: CheckCircle },
  { id: "metodologia", label: "Metodología",    Icon: Route },
  { id: "empatizar",   label: "Discover",       Icon: Users },
  { id: "definir",     label: "Define",         Icon: Search },
  { id: "idear",       label: "Ideate",         Icon: Lightbulb },
  { id: "prototipar",  label: "Prototype",     Icon: Layers },
  { id: "prueba",      label: "Testing",        Icon: CheckCircle },
  { id: "reflexion",   label: "Reflexión final",Icon: Compass },
];

/* Herramientas: ToolBadge resuelve el glifo por nombre */
const TOOLS = ["Figma", "Flutter", "Firebase", "Claude Code", "Stitch", "Figma Make", "Lovable", "Maze", "Lápiz y Papel"];

/* ─── Helpers compartidos ── */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

function FadeSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}
      className={className}>{children}</motion.div>
  );
}

function StepNode({ step, index }: { step: Step; index: number }) {
  return (
    <motion.button type="button" onClick={() => scrollTo(step.id)}
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}
      className="focus-ring group flex flex-col items-center gap-3 flex-shrink-0 w-[72px] sm:w-24 rounded-inner">
      <span className="w-14 h-14 rounded-full border-2 border-line-strong bg-surface flex items-center justify-center transition-colors duration-(--duration-fast) group-hover:bg-action group-hover:border-action">
        <step.Icon aria-hidden="true" className="size-(--size-icon-lg) text-link transition-colors duration-(--duration-fast) group-hover:text-on-action" />
      </span>
      <span className="text-caption font-semibold text-center leading-tight text-ink">{step.label}</span>
    </motion.button>
  );
}

function StepConnector({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="flex-1 flex items-start pt-7 min-w-[24px]">
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.15, ease: "easeOut" }}
        className="w-full origin-left h-0.5 rounded-control bg-line-strong" />
    </div>
  );
}

function ProcessStepper() {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-6">
      <div className="flex items-start justify-between min-w-[480px] sm:min-w-0 px-2 sm:px-8 lg:px-16">
        {STEPS.map((s, i) => (
          <div key={s.id} className="contents">
            <StepNode step={s} index={i} />
            {i < STEPS.length - 1 && <StepConnector index={i} />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Marcador de etapa (01 · Discover…): etiqueta interna del recorrido, no encabezado de sección */
function StageLabel({ text }: { text: string }) {
  return <p className="eyebrow text-accent-text mb-3">{text}</p>;
}

/* ─── Hero ── */
const HERO_TAGS = ["Proyecto individual", "Spec-driven development", "App en producción"];

function MilestoneHero() {
  const { isDark } = useTheme();
  return (
    <section id="inicio" aria-label="Presentación del caso de estudio"
      className="relative overflow-hidden bg-page pt-28 md:pt-32 pb-16 md:pb-24 scroll-mt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: skyStars(isDark, 5) }} />

      <Container size="narrow" layered className="text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow text-accent-text mb-8">
          Caso de estudio · Milestone
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-stat sm:text-title lg:text-display font-extrabold leading-tight text-ink">
          Milestone: <span className="text-link">registro financiero sin culpa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-lead max-w-measure mx-auto text-ink-body">
          Una app de finanzas personales pensada para dar tranquilidad, no para exigir control.
        </motion.p>

        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {HERO_TAGS.map((tag) => <Chip as="li" key={tag} variant="tag">{tag}</Chip>)}
        </ul>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href={MILESTONE_APP_URL} target="_blank" rel="noopener noreferrer">
            Ir a Milestone
            <ExternalLink aria-hidden="true" className="size-(--size-icon)" />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </Button>
          <Button variant="secondary" onClick={() => scrollTo("empatizar")}>Conocer proceso</Button>
        </motion.div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════════ */
export function MilestoneCaseStudy() {
  const navigate = useNavigate();

  /* El scroll al tope al entrar lo resuelve PageTransition (App.tsx) */

  return (
    <div className="min-h-screen bg-surface transition-colors duration-300">
      <CaseStudyMenuNav title="Milestone" sections={INDEX_SECTIONS} />
      <main id="main" tabIndex={-1} className="outline-none">

      {/* ── HERO ────────────────────────────────────────────────── */}
      <MilestoneHero />

      {/* ── DESCRIPCIÓN + FICHA ─────────────────────────────────── */}
      <section id="resumen" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection>
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
              <div className="space-y-6">
                <SectionTitle>El proyecto</SectionTitle>
                <p className="text-body-lg text-ink-body leading-normal">
                  El research encontró un patrón que ninguna app de finanzas termina de resolver: la persona vuelve a registrar sus gastos cuando se siente perdida con su plata, sostiene el hábito mientras recupera el control, y en el momento en que se siente tranquila, lo abandona.{" "}
                  <strong className="font-semibold text-ink">Todas las apps existentes asumen que esa disciplina va a durar para siempre</strong>, y cuando no dura, reciben a quien vuelve con saldos en rojo, rachas rotas o silencio.
                </p>
                <p className="text-body-lg text-ink-body leading-normal">
                  Milestone se diseñó para ese momento exacto de la vuelta. El Home no abre con un número en rojo: abre con una invitación a ajustar la meta a la situación real, sin borrar el progreso ni hacer sentir a la persona en falta por el tiempo que estuvo sin registrar.{" "}
                  <strong className="font-semibold text-ink">No maneja dinero real</strong>: registra lo que el usuario carga, sin conectar cuentas bancarias.
                </p>
                <div className="pt-2">
                  <p className="text-caption eyebrow text-ink-muted mb-4">Herramientas utilizadas</p>
                  <ul className="flex flex-wrap gap-2">
                    {TOOLS.map((t) => (
                      <Chip as="li" key={t} variant="tool"><ToolGlyph name={t} className="size-(--size-icon)" color={t === "Maze" ? "currentColor" : undefined} />{t}</Chip>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Rol",          value: "Product Designer & Design Engineer" },
                    { label: "Sector",       value: "Finanzas personales (sin dinero real)" },
                    { label: "Validación",   value: "5 sesiones moderadas + Maze" },
                    { label: "Formato",      value: "Proyecto individual · 10 días" },
                    { label: "Stack",        value: "Flutter · Firebase · Claude Code · Figma" },
                    { label: "Resultado",    value: "Bug crítico detectado y corregido antes de producción" },
                  ].map(({ label, value }, idx) => (
                    <motion.div key={label} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ duration: .55, delay: idx * .08 }}>
                      <Card className="p-4 h-full">
                        <p className="eyebrow text-ink-muted mb-1.5">{label}</p>
                        <p className="text-ink text-body font-semibold">{value}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <Card className="p-4 mt-2">
                  <p className="eyebrow text-ink-muted mb-2">Método de validación</p>
                  <div className="space-y-1.5">
                    {[
                      "5 sesiones moderadas 1:1 sobre el flujo de Metas",
                      "Test no moderado en Maze sobre el registro diario",
                      "UAT propio antes de exponer el producto a usuarios reales",
                    ].map((v) => (
                      <p key={v} className="text-body text-ink-body flex items-start gap-2">
                        <span aria-hidden="true" className="text-link mt-0.5 flex-shrink-0">✓</span>{v}
                      </p>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── STAR / LOGRO ────────────────────────────────────────── */}
      <section aria-labelledby="logro-titulo" className="py-16 md:py-24 bg-page">
        <Container size="narrow" className="text-center">
          <FadeSection>
            <p id="logro-titulo" className="eyebrow text-accent-text mb-6">★ Logro del proyecto</p>
            <blockquote className="text-title-sm sm:text-stat font-extrabold text-ink leading-snug mb-8">
              "Por primera vez en esta categoría de apps, quien se cae del hábito tiene una forma concreta de{" "}
              <span className="text-link">retomarlo</span>, en lugar de un producto que asume que si no fue perfecto, no vale."
            </blockquote>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {[
                { label: "Situación", desc: "Las apps de finanzas asumen disciplina perfecta y castigan a quien deja de registrar" },
                { label: "Tarea",     desc: "Diseñar un producto que reciba de vuelta a quien abandonó el hábito, sin culpa" },
                { label: "Acción",    desc: "Home rediseñado, construcción spec-driven con Claude Code y testing con 5 sesiones moderadas + Maze" },
                { label: "Resultado", desc: "SEQ 6.55/7 en Metas · bug crítico de confianza detectado y corregido a tiempo" },
              ].map(({ label, desc }) => (
                <Card key={label} className="p-4 text-left">
                  <p className="eyebrow text-accent-text">{label}</p>
                  <p className="text-ink-body text-body mt-1 leading-snug">{desc}</p>
                </Card>
              ))}
            </div>
          </FadeSection>
        </Container>
      </section>

      {/* ── RESULTADOS ──────────────────────────────────────────── */}
      <section id="resultados" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection className="text-center mb-12">
            <SectionTitle>Lo que midió el testing</SectionTitle>
            <SectionLead className="mt-3 max-w-measure mx-auto">
              Dos estudios complementarios sobre el producto funcionando: un test no moderado en Maze y 5 sesiones moderadas 1:1.
            </SectionLead>
          </FadeSection>
          <FadeSection delay={.05}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { val: "6.55/7", unit: "SEQ en Metas",          sub: "Facilidad percibida en el flujo más complejo, en 5 sesiones moderadas" },
                { val: "88.9%",  unit: "registro sin ayuda",    sub: "Completó el registro diario en el test no moderado de Maze" },
                { val: "17/20",  unit: "tareas resueltas",      sub: "De forma directa o con ayuda mínima" },
                { val: "9",      unit: "fixes a producción",    sub: "Cada uno verificado con flutter analyze y flutter build web" },
              ].map(({ val, unit, sub }) => (
                <Card key={unit} className="p-6">
                  <p className="text-stat font-extrabold mb-1 text-link">{val}</p>
                  <p className="text-ink font-semibold text-body">{unit}</p>
                  <p className="text-ink-body text-caption mt-1 leading-snug">{sub}</p>
                </Card>
              ))}
            </div>
          </FadeSection>
          <FadeSection delay={.08}>
            <Alert tone="error" className="mt-6 p-5 text-body">
              <b className="block font-semibold mb-1">1 bug crítico detectado antes de publicar</b>
              Una meta se marcaba como lograda con un aporte parcial chico. Era un problema de integridad de datos que habría roto la confianza del usuario, justo lo que el research había identificado como el enemigo del hábito.
            </Alert>
          </FadeSection>
        </div>
      </section>

      {/* ── PROCESO ─────────────────────────────────────────────── */}
      <section id="metodologia" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection className="text-center mb-12">
            <SectionTitle>El proceso, contado en decisiones</SectionTitle>
            <SectionLead className="mt-3 max-w-measure mx-auto">
              Más que una checklist de entregables: el research corrigiendo a la arquitectura, la arquitectura corrigiendo al wireframe, el testing corrigiendo al prototipo.
            </SectionLead>
          </FadeSection>
          <FadeSection delay={.1}><ProcessStepper /></FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          01 · DISCOVER
      ══════════════════════════════════════════════════════════ */}
      <section id="empatizar" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="01 · Discover" />
            <SectionTitle className="mb-4">La hipótesis que se quedaba corta</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              La hipótesis inicial era la típica: la gente no controla sus finanzas porque las apps que existen son muy complejas, muy frías, o no generan hábito. Después de hablar con tres personas reales (Rossana, Gabriel y María) quedó claro que esa hipótesis, aunque no estaba mal, se quedaba corta.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              El problema no era de herramientas ni de información. Era emocional. Las tres personas ya usaban algo (una app del banco, una billetera digital, un Excel, un cuaderno) y las tres, en algún momento, habían dejado de anotar. No por vagas: porque el esfuerzo de sostener el registro les pesaba más que el beneficio de tenerlo.
            </p>
          </FadeSection>

          {/* Explorador filtrable — Entrevistas / Benchmark / Personas / Dolores */}
          <FadeSection delay={.05}>
            <MilestoneDiscoverExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          02 · DEFINE
      ══════════════════════════════════════════════════════════ */}
      <section id="definir" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="02 · Define" />
            <SectionTitle className="mb-4">Tres piezas, un MVP con foco</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              Con los dolores mapeados, definir no fue armar una lista de features: fue decidir qué versión de Milestone merecía construirse primero, con evidencia y no por intuición. How Might We tradujo los tres dolores más críticos en preguntas de diseño accionables, evitando la trampa de resolver todo desde un solo ángulo al ser una sola persona detrás del proyecto.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              El journey map de Sol, de la frustración inicial al hábito sostenido, mostró en qué momento exacto el producto tenía que intervenir. Cruzando esas dos piezas quedó un alcance claro: una app de registro, no una billetera, con el cierre emocional como diferencial frente a Wallet y Spendee.
            </p>
          </FadeSection>

          <FadeSection delay={.05}>
            <MilestoneDefineExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          03 · IDEATE
      ══════════════════════════════════════════════════════════ */}
      <section id="idear" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="03 · Ideate" />
            <SectionTitle className="mb-4">La decisión que se revisó al chocar con evidencia</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              La arquitectura de información no salió de un sitemap armado a criterio propio: nació de un card sorting abierto en Useberry, con personas reales agrupando funcionalidades a su manera. Ese primer sitemap todavía tenía "Aprender" como sección propia, pero al bajarlo a wireframes lo-fi esa decisión chocó con el research: nadie había pedido estudiar, habían pedido entender en el momento. La sección se disolvió en tips contextuales dentro de otros flujos.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              Con la arquitectura ya puesta a prueba, el flujo completo se mapeó paso a paso en Figma, desde el primer registro hasta el hábito sostenido, y quedó un navegador final de cinco piezas: Home, Ahorro, Registrar, Historial y Perfil, con el Home rediseñado para invitar a definir una meta en lugar de mostrar números en rojo. Las 8 pantallas del flujo se bocetaron en baja fidelidad, a mano y con Stitch para ganar velocidad, validando estructura antes de invertir en color.
            </p>
          </FadeSection>

          <FadeSection delay={.05}>
            <MilestoneIdeateExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          04 · PROTOTIPAR (UI + construcción con IA + UAT)
      ══════════════════════════════════════════════════════════ */}
      <section id="prototipar" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="04 · Prototype" />
            <SectionTitle className="mb-4">De pantalla diseñada a producto vivo</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              El branding se pensó a propósito no financiero: paleta y tipografía que alejaran a Milestone de la estética bancaria tradicional, construidas sobre los roles de color de Material Design 3, en modo claro y oscuro, con contraste verificado contra WCAG AA. En vez de subir las 30-40 pantallas de la app a alta fidelidad antes de saber si algo funcionaba, se priorizó un solo flujo completo (Metas de ahorro, el que ya se sabía que se iba a testear) para sentar ahí un sistema de componentes real; el resto se resolvió más rápido con Stitch.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              El salto de pantalla diseñada a producto vivo fue una construcción guiada por especificación (spec-driven): antes del primer prompt, cada pantalla de Figma se tradujo a una especificación sin ambigüedad, y con eso dirigí el desarrollo con Claude Code en Flutter y Firebase. Las decisiones de diseño fueron mías; la IA implementó. El prototipo de testing se armó al revés de lo habitual, del código ya desarrollado a Figma con el MCP de Claude, y antes de exponerlo a nadie hubo una etapa de UAT propio que detectó a tiempo un ícono roto que hubiera arruinado la credibilidad del prototipo en Maze.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              El design system también vive en el código: los tokens están en <code className="text-caption">lib/theme/app_theme.dart</code> y un inventario (<code className="text-caption">ui_inventory.html</code>) cataloga 46 variantes reales de UI, entre botones, inputs, cards, modales y navegación, reconstruidas con esos tokens y enlazadas a su archivo y línea.
            </p>
          </FadeSection>

          <FadeSection delay={.05}>
            <MilestonePrototypeExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          05 · TESTING
      ══════════════════════════════════════════════════════════ */}
      <section id="prueba" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="05 · Testing" />
            <SectionTitle className="mb-4">Dos estudios complementarios</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              El plan de testing se armó como dos estudios complementarios: un test no moderado en Maze sobre el registro diario de gastos e ingresos, y cinco sesiones moderadas 1:1 sobre Metas, el flujo con más componentes y jerarquía visual del producto. Los resultados validaron la apuesta (6.55/7 de facilidad percibida en Metas, 88.9% de éxito en el registro diario sin ayuda y 17 de 20 tareas resueltas de forma directa o con ayuda mínima), pero lo más valioso no fueron los números, sino lo que las sesiones moderadas destaparon.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              Ahí apareció el hallazgo crítico del proyecto: una meta de $20.000 se marcaba como "lograda" tras un aporte de solo $5.000, un bug de integridad de datos que hubiera validado exactamente la desconfianza que todo el research había identificado como el enemigo del hábito. Cada hallazgo pasó por severidad, fix y deploy: 9 fixes a producción, cada uno verificado con flutter analyze y flutter build web antes de publicarse. Entre ellos, faltaba la meta viewport y los celulares reales mostraban el mockup de escritorio, el botón "+" de la barra solo respondía en la mitad de su círculo y los formularios no mostraban errores de validación.
            </p>
          </FadeSection>

          <FadeSection delay={.05}>
            <MilestoneTestingExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          LO QUE ESTE PROYECTO ME DEJA
      ══════════════════════════════════════════════════════════ */}
      <section id="reflexion" className="py-16 md:py-20 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-10">
          <FadeSection>
            <SectionTitle className="mb-4">Lo que este proyecto me deja</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              La pregunta no era cómo hacer una app de finanzas más completa, sino cómo hacer una que alguien realmente sostenga. El testing confirmó una parte de esa apuesta (el flujo más complejo se pudo usar sin instrucciones en la gran mayoría de los casos), pero, sobre todo, confirmó por qué vale la pena testear antes de lanzar: el bug que encontró es exactamente el tipo de falla que le hubiera dado la razón, por las razones equivocadas, a la desconfianza que todo el research había identificado como el verdadero enemigo del hábito financiero.
            </p>
          </FadeSection>

          <FadeSection delay={.06}>
            <p className="eyebrow mb-3 text-accent-text">Roadmap</p>
            <ul className="flex flex-wrap gap-2">
              {[
                "Feedback visual inmediato tras cada aporte a una meta",
                "Vista de historial de metas cumplidas",
                "Reforzar en el onboarding que Milestone registra plata, no la maneja",
                "Simulador de ahorro y gamificación (Fase 2, ya definidos desde Define)",
              ].map((item) => (
                <Chip as="li" key={item} variant="tool" className="whitespace-normal">{item}</Chip>
              ))}
            </ul>
          </FadeSection>

          <FadeSection delay={.08}>
            <blockquote className="border-l-4 border-brand-orange pl-6 py-2">
              <p className="text-lead text-ink-body leading-normal">
                "La parte más valiosa de este proceso no fue diseñar la pantalla que se ve bien, sino sostener el rigor de research, testing y QA sobre el propio código el tiempo suficiente para que apareciera el problema que en verdad importaba, y no quedarme solo con el que era más fácil de ver."
              </p>
            </blockquote>
          </FadeSection>

          <FadeSection delay={.1}>
            <Card className="p-8 text-center">
              <p className="text-lead sm:text-title-sm font-extrabold leading-normal max-w-2xl mx-auto text-ink">
                El hábito no se rompe por un mal día: quien deja de registrar encuentra una invitación a volver, no un castigo.
              </p>
              <p className="text-ink-body mt-4 text-body">
                SEQ 6.55/7 en Metas, el flujo más complejo del producto · 88.9% completó el registro diario sin ayuda de nadie.
              </p>
              <p className="text-accent-text mt-4 eyebrow">
                Proyecto individual · Diseño + desarrollo asistido por IA
              </p>
            </Card>
          </FadeSection>
        </div>
      </section>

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
              data-ga-action="cta_click"
              data-ga-category="CTA"
              data-ga-label="Contactar - Milestone">
              Ir a contacto
            </Button>
          </FadeSection>
        </Container>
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
              <Button variant="secondary" size="md" onClick={() => navigate("/case-study/iupi")}>
                Ver IUPI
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
