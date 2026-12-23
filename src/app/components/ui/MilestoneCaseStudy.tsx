/**
 * MilestoneCaseStudy — case study de Milestone.
 * Header sticky con menú (índice del caso de estudio + navegación general)
 * y barra de progreso de lectura. Orden por importancia: resultados, problema,
 * decisiones (cada una con su pantalla) y proceso. El detalle de cada etapa
 * queda en su explorador, que filtra entre distintas vistas.
 */
import "./milestoneFonts";
import { ElementType } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, ArrowRight, ExternalLink,
  Users, Search, Lightbulb, Layers, CheckCircle,
  Info, Compass,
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
import { FadeSection, StageLabel, ToolChips, ContributionSection, Shot, StageIntro, DecisionBlock } from "./CaseStudyParts";
import { scrollBehavior } from "../../utils/motion";
import shotAhorro from "../../../imports/Section - Ahorro.png";
import shotActivas from "../../../imports/Metas activas.png";
import shotLogradas from "../../../imports/Metas logradas.png";
import shotDetalle from "../../../imports/Vista detalle meta activa.png";
import shotCrear from "../../../imports/Crear meta.png";
import shotEditar from "../../../imports/Editar meta.png";
import shotCreada from "../../../imports/Meta creada.png";
import milestoneLogo from "../../../imports/milestone-logo.webp";
import shotHome from "../../../imports/milestone-home.webp";
import shotRegistrar from "../../../imports/milestone-registrar.webp";
import loFiInicio from "../../../imports/Inicio (B&N Lo-Fi).png";
import loFiRegistrar from "../../../imports/Registrar (B&N Lo-Fi).png";
import loFiMetas from "../../../imports/Metas (B&N Lo-Fi).png";

/* Azul de la identidad de Milestone (Figma): fondo de las pantallas y de la frase del caso. */
const MILESTONE_NAVY = "bg-[#4A4E78]";

const MILESTONE_APP_URL = "https://milestone-cc9af.web.app/";

/* ─── Índice de secciones para el sheet ── */
interface IndexSection { id: string; label: string; Icon: ElementType; }
const INDEX_SECTIONS: IndexSection[] = [
  { id: "inicio",      label: "Portada",      Icon: Info },
  { id: "resultados",  label: "Resultados",   Icon: CheckCircle },
  { id: "empatizar",   label: "El problema",  Icon: Users },
  { id: "decisiones",  label: "Decisiones",   Icon: Lightbulb },
  { id: "definir",     label: "Alcance",      Icon: Search },
  { id: "idear",       label: "Arquitectura", Icon: Layers },
  { id: "prototipar",  label: "Construcción", Icon: Layers },
  { id: "prueba",      label: "Testing",      Icon: CheckCircle },
  { id: "reflexion",   label: "Aprendizajes", Icon: Compass },
];

/* Herramientas: ToolBadge resuelve el glifo por nombre */
const TOOLS = ["Figma", "Flutter", "Firebase", "Claude Code", "Stitch", "Figma Make", "Lovable", "Maze", "Lápiz y Papel"];

/* ─── Helpers compartidos ── */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

/* ─── Hero ── */
const HERO_TAGS = ["Proyecto individual", "Spec-driven development", "App en producción"];

function MilestoneHero() {
  const { isDark } = useTheme();
  return (
    <section id="inicio" aria-label="Presentación del caso de estudio"
      className="relative overflow-hidden bg-page pt-28 md:pt-32 pb-16 md:pb-24 scroll-mt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: skyStars(isDark, 5) }} />

      <Container layered className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
        <img src={milestoneLogo} alt="Logo de Milestone" width={88} height={88} className="mb-5 size-22" />
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow text-accent-text mb-8">
          Caso de estudio · Milestone
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-stat sm:text-title font-extrabold leading-tight text-ink">
          Milestone: <span className="text-link">registro financiero sin culpa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-lead max-w-measure text-ink-body">
          Una app de finanzas personales pensada para dar tranquilidad, no para exigir control.
        </motion.p>

        <ul className="mt-8 flex flex-wrap gap-2">
          {HERO_TAGS.map((tag) => <Chip as="li" key={tag} variant="tag">{tag}</Chip>)}
        </ul>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-start gap-3">
          <Button href={MILESTONE_APP_URL} target="_blank" rel="noopener noreferrer">
            Ir a Milestone
            <ExternalLink aria-hidden="true" className="size-(--size-icon)" />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </Button>
          <Button variant="secondary" onClick={() => scrollTo("decisiones")}>Ver decisiones</Button>
        </motion.div>

        </div>

        <div className="flex items-start gap-3 sm:gap-6">
          <Shot eager src={shotHome} alt="Home de Milestone: «Retomá tu hábito», con un botón para definir una meta" className="w-[45%] max-w-60" />
          <Shot eager src={shotRegistrar} alt="Registrar un ingreso o un gasto" className="w-[45%] max-w-60 mt-10" />
        </div>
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

      {/* ── FICHA ───────────────────────────────────────────────── */}
      <section id="resumen" aria-label="Ficha del proyecto" className="py-10 bg-page border-y border-divider scroll-mt-20">
        <Container>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Rol",     value: "Product Designer & Design Engineer" },
              { label: "Formato", value: "Proyecto individual · 10 días" },
              { label: "Sector",  value: "Finanzas personales (no maneja dinero real)" },
              { label: "Stack",   value: "Flutter · Firebase · Claude Code · Figma" },
            ].map(({ label, value }) => (
              <div key={label}>
                <dt className="eyebrow text-ink-muted mb-1.5">{label}</dt>
                <dd className="text-body font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6"><ToolChips names={TOOLS} /></div>
        </Container>
      </section>

      {/* ── RESULTADOS ──────────────────────────────────────────── */}
      <section id="resultados" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection className="mb-10">
            <SectionTitle>El flujo más complejo se pudo usar casi sin ayuda</SectionTitle>
            <SectionLead className="mt-3 max-w-measure">5 sesiones moderadas 1:1 y un test no moderado en Maze.</SectionLead>
          </FadeSection>
          <FadeSection delay={.05}>
            <Card className="p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
              <p className="text-display font-extrabold leading-tight text-link">6.55<span className="text-title-sm">/7</span></p>
              <p className="text-lead text-ink leading-snug max-w-sm">de facilidad percibida en Metas, el flujo más complejo del producto (escala SEQ, 7 = muy fácil)</p>
            </Card>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { val: "88.9%", unit: "registró su día sin ayuda" },
                { val: "17/20", unit: "tareas resueltas solas o con ayuda mínima" },
                { val: "9",     unit: "correcciones publicadas en producción" },
              ].map(({ val, unit }) => (
                <Card key={val} className="p-6">
                  <p className="text-stat font-extrabold text-link">{val}</p>
                  <p className="text-ink-body text-body leading-snug mt-1">{unit}</p>
                </Card>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── EL PROBLEMA ─────────────────────────────────────────── */}
      <section id="empatizar" className="py-16 md:py-24 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="El problema" />
            <SectionTitle className="mb-4">No faltaban herramientas: sostener el registro pesaba</SectionTitle>
            <p className="text-body-lg text-ink-body max-w-measure leading-normal">
              Rossana, Gabriel y María ya usaban algo para anotar, y las tres personas habían dejado de hacerlo.
            </p>
          </FadeSection>
          <FadeSection delay={.05}>
            <ol className="grid gap-4 md:grid-cols-3">
              {[
                { n: "1", t: "Vuelve",    d: "Cuando se siente perdida con su plata." },
                { n: "2", t: "Sostiene",  d: "Mientras recupera el control." },
                { n: "3", t: "Abandona",  d: "Cuando se tranquiliza. Las apps la reciben con rojo, rachas rotas o silencio." },
              ].map(({ n, t, d }) => (
                <Card as="li" key={n} className="p-6">
                  <p className="text-stat font-extrabold text-accent-text">{n}</p>
                  <p className="text-lead font-semibold text-ink">{t}</p>
                  <p className="text-body text-ink-body mt-1 leading-snug">{d}</p>
                </Card>
              ))}
            </ol>
            <blockquote className={`mt-4 rounded-card-featured ${MILESTONE_NAVY} text-white p-8 sm:p-12`}>
              <p className="text-title-sm sm:text-stat font-extrabold leading-snug max-w-measure">
                Milestone está pensada para quien vuelve, sin culpa.
              </p>
            </blockquote>
          </FadeSection>
          <FadeSection delay={.08}>
            <MilestoneDiscoverExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ── DECISIONES ──────────────────────────────────────────── */}
      <section id="decisiones" className="py-16 md:py-24 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-16 md:space-y-24">
          <FadeSection>
            <SectionTitle>Cuatro decisiones para que volver no cueste</SectionTitle>
          </FadeSection>
          <FadeSection>
            <DecisionBlock backdrop={MILESTONE_NAVY}
              title="El Home invita a retomar, no reclama"
              problem="Quien vuelve se encuentra con saldos en rojo, rachas rotas o silencio."
              decision="«Retomá tu hábito» y un botón para definir una meta, sin números en rojo."
              shot={{ src: shotHome, alt: "Home sin meta activa: «Retomá tu hábito» y el botón Definir meta" }} />
          </FadeSection>
          <FadeSection>
            <DecisionBlock backdrop={MILESTONE_NAVY}
              title="Cada meta nueva se celebra"
              problem="Registrar no tenía ningún cierre emocional."
              decision="Una confirmación que reconoce el paso y propone el siguiente."
              shot={{ src: shotCreada, alt: "Meta creada: «Hoy empezaste algo importante», con un tip de ahorro" }} />
          </FadeSection>
          <FadeSection>
            <DecisionBlock backdrop={MILESTONE_NAVY}
              title="Un atraso se muestra como algo que se puede resolver"
              problem="Ver que se está en falta empuja a abandonar."
              decision="La meta atrasada dice cuánto hace falta por mes para llegar."
              shot={{ src: shotActivas, alt: "Metas activas: en tiempo, atrasada con el monto mensual requerido, y adelantada" }} />
          </FadeSection>
          <FadeSection>
            <DecisionBlock backdrop={MILESTONE_NAVY}
              title="La ayuda aparece donde se la necesita"
              problem="Nadie había pedido estudiar finanzas: habían pedido entender en el momento."
              decision="Descarté la sección «Aprender» y la convertí en tips dentro de cada flujo."
              shot={{ src: shotDetalle, alt: "Detalle de una meta con un tip de ahorro junto al botón de añadir" }} />
          </FadeSection>
        </div>
      </section>

      {/* ── ALCANCE ─────────────────────────────────────────────── */}
      <section id="definir" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageIntro stage="Alcance"
              title="Una app para registrar, no una billetera"
              lead="How Might We y el journey map de Sol dejaron el MVP en tres piezas, con el cierre emocional como diferencial frente a Wallet y Spendee."
              shots={[{ src: loFiMetas, alt: "Wireframe de la sección Ahorro, con metas y proyección", caption: "Ahorro: total, metas y proyección" }]} />
          </FadeSection>
          <FadeSection delay={.05}>
            <MilestoneDefineExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ── ARQUITECTURA ────────────────────────────────────────── */}
      <section id="idear" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageIntro stage="Arquitectura"
              title="De un card sorting a cinco secciones"
              lead="El primer mapa incluía «Aprender». Al bajarlo a wireframes quedaron Home, Ahorro, Registrar, Historial y Perfil."
              shots={[
                { src: loFiInicio, alt: "Wireframe de Inicio con la meta semanal y los registros recientes", caption: "Inicio: la meta y los últimos registros" },
                { src: loFiRegistrar, alt: "Wireframe para registrar un ingreso o un gasto", caption: "Registrar: ingreso o gasto en una pantalla" },
              ]} />
          </FadeSection>
          <FadeSection delay={.05}>
            <MilestoneIdeateExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ── CONSTRUCCIÓN ────────────────────────────────────────── */}
      <section id="prototipar" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageIntro stage="Construcción"
              title="Las decisiones fueron mías; la IA implementó"
              lead="Cada pantalla de Figma pasó a una especificación y con eso dirigí a Claude Code en Flutter y Firebase."
              shots={[
                { src: shotCrear, alt: "Crear meta, con simulador de progreso", caption: "Crear meta: un simulador muestra el avance" },
                { src: shotEditar, alt: "Editar meta, con el ahorro sugerido por día", caption: "Editar meta: recalcula el ahorro por día" },
              ]} />
          </FadeSection>
          <FadeSection delay={.05}>
            <MilestonePrototypeExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ── TESTING ─────────────────────────────────────────────── */}
      <section id="prueba" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageIntro stage="Testing"
              title="Probar destapó una meta “lograda” sin estarlo"
              lead="Era el error que más podía romper la confianza, justo lo que la investigación había señalado como enemigo del hábito."
              shots={[{ src: shotLogradas, alt: "Pantalla de metas logradas", caption: "Metas logradas: el estado que se activaba antes de tiempo" }]}>
              <div className="space-y-3">
                <Alert tone="error" className="p-5 text-body">
                  <b className="block font-semibold mb-1">Antes</b>
                  Una meta de $20.000 se marcaba «lograda» con un aporte de $5.000.
                </Alert>
                <Card border="strong" className="p-5">
                  <p className="eyebrow text-accent-text mb-1">Después</p>
                  <p className="text-body text-ink leading-normal">Corregí el cálculo de progreso y lo publiqué en producción.</p>
                </Card>
              </div>
            </StageIntro>
          </FadeSection>
          <FadeSection delay={.05}>
            <MilestoneTestingExplorer />
          </FadeSection>
        </div>
      </section>

      {/* ── APRENDIZAJES ────────────────────────────────────────── */}
      <section id="reflexion" className="py-16 md:py-20 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-10">
          <FadeSection>
            <SectionTitle className="mb-8">Lo que me llevo</SectionTitle>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { t: "El problema era emocional", d: "La hipótesis de apps complejas o frías se quedaba corta." },
                { t: "La evidencia cambia el diseño", d: "Una sección entera salió cuando chocó con el research." },
                { t: "Testear antes de lanzar", d: "El error que más importaba apareció recién con personas usando el producto." },
              ].map(({ t, d }) => (
                <Card key={t} className="p-6">
                  <p className="text-lead font-semibold text-ink mb-2 leading-snug">{t}</p>
                  <p className="text-body text-ink-body leading-normal">{d}</p>
                </Card>
              ))}
            </div>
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

        </div>
      </section>

      <ContributionSection items={[
        { term: "Research", desc: "Entrevistas, benchmark y personas que mostraron el patrón de abandono y retorno del hábito, y la desconfianza como principal riesgo." },
        { term: "Producto", desc: "Home rediseñado para recibir a quien vuelve: invita a ajustar la meta sin borrar el progreso ni mostrar números en rojo." },
        { term: "Construcción", desc: "Producto funcionando en Flutter y Firebase, con construcción spec-driven asistida por Claude Code." },
        { term: "Validación", desc: "5 sesiones moderadas 1:1 sobre Metas y un test no moderado en Maze sobre el registro diario, más un UAT propio." },
        { term: "Calidad", desc: "Detección del bug crítico de integridad de datos y correcciones verificadas con flutter analyze y flutter build web." },
      ]} />

      {/* ══════════════════════════════════════════
          CONTACT CTA
      ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-page py-16 md:py-24">
        <Container layered>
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
