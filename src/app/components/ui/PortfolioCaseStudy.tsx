import { ElementType, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, ArrowRight,
  Users, Search, Lightbulb, Layers, CheckCircle,
  PenLine, Code2, Palette, LayoutDashboard, Smartphone,
  Eye, BookOpen, Briefcase, Info, Route, Github, ExternalLink,
} from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyMenuNav, type CaseStudyIndexSection } from "./CaseStudyMenuNav";
import { portfolioPort } from "../../../imports/portfolioPortImage";
import vibeDesign1 from "../../../imports/Portfolio vibe-design1.webp";
import vibeDesign2 from "../../../imports/Portfolio vibe-design2.webp";
import { Button } from "../ds/Button";
import { Container } from "../ds/Container";
import { SectionTitle, SectionLead } from "../ds/SectionHeading";
import { Card } from "../ds/Card";
import { FadeSection, ProcessStepper, StageLabel, ToolChips, accentOf, ContributionSection } from "./CaseStudyParts";
import { scrollBehavior } from "../../utils/motion";

/* ─── Types ──────────────────────────────────────────────────────────────── */
/* ─── Steps ──────────────────────────────────────────────────────────────── */
interface Step { id: string; num: string; label: string; Icon: ElementType; }
const STEPS: Step[] = [
  { id: "empatizar",  num: "01", label: "Empatizar",  Icon: Users },
  { id: "definir",    num: "02", label: "Definir",    Icon: Search },
  { id: "idear",      num: "03", label: "Idear",      Icon: Lightbulb },
  { id: "prototipar", num: "04", label: "Prototipar", Icon: Layers },
  { id: "prueba",     num: "05", label: "Prueba",     Icon: CheckCircle },
];

const TOOL_NAMES = ["Figma Make", "Lápiz y Papel", "Claude Code", "Lovable", "ChatGPT"];

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

/* HeroCanvas removed — replaced by <CaseStudyHero /> */

/* ─── Índice — para el menú hamburguesa compartido (CaseStudyMenuNav) ──── */
const INDEX_SECTIONS: CaseStudyIndexSection[] = [
  { id: "inicio",      label: "Portfolio Web", Icon: Info },
  { id: "resumen",     label: "El proyecto",   Icon: Info, navLabel: "El proyecto" },
  { id: "metodologia", label: "Metodología",   Icon: Route },
  ...STEPS.map((s, i) => ({ id: s.id, label: s.label, Icon: s.Icon, navLabel: i === 0 ? "Proceso" : undefined })),
];

/* ─── Portfolio IA Diagram ───────────────────────────────────────────────── */
function PortfolioIADiagram() {
  const bg       = "var(--surface)";
  const lineClr  = "var(--line-strong)";
  const l2Bg     = "var(--tint)";
  const l2Border = "var(--tint)";
  const txtL2    = "var(--ink-body)";
  const rootCX   = 280;
  const l1Y = 62, l1W = 90, l1H = 26;
  const l2Y0 = 108, l2W = 82, l2H = 22, l2Gap = 28;

  const cols: Array<{ cx: number; label: string; color: string; items: Array<{ t: string; hl?: boolean }> }> = [
    { cx:  70, label: "Principal",  color: "var(--link)", items: [{ t: "Inicio" }, { t: "Sobre mi" }, { t: "Recomend." }, { t: "Contacto" }] },
    { cx: 210, label: "Proyectos",  color: "var(--link)", items: [{ t: "IUPI" }, { t: "Bookie" }, { t: "Mas+Bank" }, { t: "Portfolio", hl: true }] },
    { cx: 350, label: "Proceso",    color: "var(--link)", items: [{ t: "Empatizar" }, { t: "Definir" }, { t: "Idear" }, { t: "Prototipo" }, { t: "Prueba" }] },
    { cx: 490, label: "Diseno",     color: "var(--ink-muted)", items: [{ t: "Colores" }, { t: "Tipografia" }, { t: "Motion" }, { t: "Dark Mode" }] },
  ];

  return (
    <svg viewBox="0 0 560 264" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="264" rx="12" fill={bg} />
      {cols.map((col) => (
        <line key={col.label + "-fan"} x1={rootCX} y1={34} x2={col.cx} y2={l1Y} stroke={lineClr} strokeWidth="1.5" />
      ))}
      {/* Root */}
      <rect x={rootCX - 52} y={14} width={104} height={24} rx={12} fill="#025959" />
      <text x={rootCX} y={30} textAnchor="middle" fontSize="9" fontWeight="700" fill="white">Portfolio Web</text>

      {cols.map((col) => (
        <g key={col.label}>
          <rect x={col.cx - l1W / 2} y={l1Y} width={l1W} height={l1H} rx={8} fill={col.color} />
          <text x={col.cx} y={l1Y + 15} textAnchor="middle" fontSize="8" fontWeight="700" fill="white" letterSpacing="0.3">{col.label}</text>
          {col.items.map((item, i) => {
            const y = l2Y0 + i * l2Gap;
            return (
              <g key={item.t}>
                <line x1={col.cx} y1={l1Y + l1H} x2={col.cx} y2={y} stroke={lineClr} strokeWidth="1" />
                <rect x={col.cx - l2W / 2} y={y} width={l2W} height={l2H} rx={6}
                  fill={item.hl ? "#FF8300" : l2Bg}
                  stroke={item.hl ? "#FF8300" : l2Border}
                  strokeWidth={item.hl ? 0 : 1} />
                <text x={col.cx} y={y + 14} textAnchor="middle" fontSize="7.5"
                  fontWeight={item.hl ? "700" : "500"}
                  fill={item.hl ? "white" : txtL2}>{item.t}</text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="280" y="256" textAnchor="middle" fontSize="7" fill={"var(--ink-muted)"} letterSpacing="1.5">
        ARQUITECTURA DE INFORMACION · 4 AREAS · 17 PANTALLAS
      </text>
    </svg>
  );
}

/* ─── Portfolio Flow Diagram ─────────────────────────────────────────────── */
function PortfolioFlowDiagram() {
  const bg      = "var(--surface)";
  const nodeBg  = "var(--tint)";
  const border  = "var(--line-strong)";
  const txt     = "var(--ink)";
  const muted   = "var(--ink-muted)";
  const lineClr = "var(--line-strong)";
  const teal    = "var(--action)";
  const orange  = "var(--color-brand-orange)";

  const N = (x: number, y: number, w: number, h: number, label: string, sub: string, hi?: "teal" | "orange" | "gray") => {
    const fill   = hi === "teal" ? teal : hi === "orange" ? orange : hi === "gray" ? ("var(--tint)") : nodeBg;
    const stroke = hi ? "none" : border;
    const tFill  = hi === "teal" ? "var(--on-action)" : hi === "orange" ? "var(--color-on-orange)" : txt;
    const sFill  = hi === "teal" ? "var(--on-action)" : hi === "orange" ? "var(--color-on-orange)" : muted;
    return (
      <g key={label}>
        <rect x={x - w / 2} y={y} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth="1" />
        <text x={x} y={y + h / 2 - 3} textAnchor="middle" fontSize="8" fontWeight="700" fill={tFill}>{label}</text>
        {sub && <text x={x} y={y + h / 2 + 9} textAnchor="middle" fontSize="6.5" fill={sFill}>{sub}</text>}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 260 420" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="420" rx="12" fill={bg} />

      {/* Start */}
      {N(130, 14, 90, 26, "Visitante", "", "teal")}

      {/* F1 */}
      <line x1="130" y1="40" x2="130" y2="56" stroke={lineClr} strokeWidth="1.5" />
      {N(130, 56, 110, 30, "F1 Home", "Hero · Presentacion", "teal")}

      {/* F2 */}
      <line x1="130" y1="86" x2="130" y2="100" stroke={lineClr} strokeWidth="1.5" />
      {N(130, 100, 110, 30, "F2 Proyectos", "Cards interactivas", "teal")}

      {/* Click */}
      <line x1="130" y1="130" x2="130" y2="144" stroke={lineClr} strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="130" y="141" textAnchor="middle" fontSize="6.5" fill={muted}>click en card</text>

      {/* F3 */}
      <line x1="130" y1="146" x2="130" y2="160" stroke={lineClr} strokeWidth="1.5" />
      {N(130, 160, 120, 34, "F3 Case Study", "Proceso detallado", "orange")}

      {/* Fork to other sections */}
      <line x1="70"  y1="177" x2="130" y2="177" stroke={lineClr} strokeWidth="1" />
      <line x1="70"  y1="177" x2="70"  y2="194" stroke={lineClr} strokeWidth="1" />
      {N(70, 194, 90, 26, "Otras secciones", "", "gray")}

      {/* F4 Contact */}
      <line x1="130" y1="194" x2="130" y2="210" stroke={lineClr} strokeWidth="1.5" />
      {N(130, 210, 110, 30, "F4 Contacto", "Objetivo final", "teal")}

      {/* Loop arrow from case study back to projects */}
      <path d="M 188 177 Q 218 177 218 210 Q 218 240 188 240 L 188 236" stroke={lineClr} strokeWidth="1" fill="none" strokeDasharray="4 3" />

      {/* Legend */}
      <rect x="10" y="258" width="240" height="150" rx="8"
        fill={"var(--tint)"}
        stroke={border} strokeWidth="1" />
      <text x="20" y="274" fontSize="6.5" fontWeight="700" fill={muted} letterSpacing="1.2">FLUJOS DE USUARIO</text>
      {[
        ["F1", "Home — primera impresion"],
        ["F2", "Proyectos — showcase de trabajo"],
        ["F3", "Case Study — proceso y criterio"],
        ["F4", "Contacto — objetivo de conversion"],
      ].map(([num, label], i) => (
        <g key={num}>
          <rect x="18" y={282 + i * 28} width={14} height={8} rx="3"
            fill={num === "F3" ? orange : teal} />
          <text x="24" y={289 + i * 28} textAnchor="middle" fontSize="5.5" fontWeight="700" fill="white">{num}</text>
          <text x="38" y={289 + i * 28} fontSize="7" fill={txt}>{label}</text>
          <rect x="38" y={294 + i * 28} width={Number(label.length) * 3.5} height={4} rx="2"
            fill={"var(--tint)"} />
        </g>
      ))}
    </svg>
  );
}

/* ─── Diagrama de desarrollo asistido por IA ────────────────────────────────────────────────── */
function AIBuildDiagram() {
  const bg     = "var(--surface)";
  const txt    = "var(--ink)";
  const muted  = "var(--ink-muted)";
  const lineClr = "var(--line-strong)";

  const steps = [
    { x:  54, label: "Concepto",  sub: "Sketch\nmanual",      color: "var(--accent-text)" },
    { x: 162, label: "Spec",      sub: "Especificacion\n+ prompt", color: "var(--accent-text)" },
    { x: 270, label: "Claude Code", sub: "React + TS\nimplementado", color: "var(--link)" },
    { x: 378, label: "Review",    sub: "Revision de\ndiseno",  color: "var(--link)" },
    { x: 486, label: "Iteracion", sub: "Rama +\npull request", color: "var(--accent-text)" },
  ];

  return (
    <svg viewBox="0 0 540 140" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="540" height="140" rx="12" fill={bg} />

      {/* Connectors */}
      {steps.slice(0, -1).map((s, i) => (
        <line key={i} x1={s.x + 26} y1={46} x2={steps[i + 1].x - 26} y2={46}
          stroke={lineClr} strokeWidth="2" />
      ))}

      {/* Step nodes */}
      {steps.map((s) => (
        <g key={s.label}>
          <circle cx={s.x} cy={46} r={26} fill="var(--tint)" stroke={s.color} strokeWidth="1.5" />
          <text x={s.x} y={42} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={s.color}>{s.label}</text>
          {s.sub.split("\n").map((line, i) => (
            <text key={i} x={s.x} y={53 + i * 9} textAnchor="middle" fontSize="6" fill={muted}>{line}</text>
          ))}
        </g>
      ))}

      {/* Loop back arrow */}
      <path d="M 486 72 Q 486 108 270 108 Q 54 108 54 72" stroke={lineClr} strokeWidth="1" fill="none" strokeDasharray="5 4" />
      <text x="270" y="120" textAnchor="middle" fontSize="6.5" fill={muted}>iteracion continua</text>

      {/* Label */}
      <text x="270" y="134" textAnchor="middle" fontSize="6.5" fill={"var(--ink-muted)"} letterSpacing="1.2">
        DISEÑO POR MÍ, IMPLEMENTACIÓN CON CLAUDE CODE
      </text>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════════ */
export function PortfolioCaseStudy() {
  const navigate = useNavigate();

  /* El scroll al tope al entrar lo resuelve PageTransition (App.tsx) */

  return (
    <div className="min-h-screen bg-surface transition-colors duration-300">
      <CaseStudyMenuNav title="Portfolio Web" sections={INDEX_SECTIONS} />
      <main id="main" tabIndex={-1} className="outline-none">

      {/* ── HERO ────────────────────────────────────────────────── */}
      <div id="inicio">
        <CaseStudyHero
          badgeLabel="Caso de estudio · Portfolio Web"
          titlePrefix="Portfolio Web:"
          titleAccent="diseñado y programado"
          description="De brief en blanco a producto publicado: un portfolio diseñado por mí e implementado con Claude Code, con desarrollo asistido por IA."
          tags={["Proyecto personal", "Diseño + desarrollo con IA", "2025"]}
          image={portfolioPort}
          imageAlt="Portfolio Web: vista general"
          imageDesktop={vibeDesign1}
          imageMobileSmall={vibeDesign2}
          variant="desktop-phone"
        />
      </div>

      {/* ── DESCRIPCIÓN + FICHA ─────────────────────────────────── */}
      <section id="resumen" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection>
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
              <div className="space-y-6">
                <SectionTitle>Un portfolio que muestra el proceso, no solo el resultado</SectionTitle>
                {/* Éxito logrado — primer párrafo */}
                <p className="text-body-lg text-ink-body leading-normal">
                  Este portfolio existe porque el trabajo de una diseñadora no puede vivir en carpetas locales. El resultado, el propio sitio que estás viendo, es también el punto de partida de la historia:{" "}
                  <strong className="font-semibold text-link">design system propio, cinco casos de estudio completos, modo claro y oscuro, diseño responsive y transiciones de página</strong>, hecho en 2 semanas.
                </p>
                {/* Método — segundo párrafo */}
                <p className="text-body-lg text-ink-body leading-normal">
                  La metodología fue tan importante como el resultado:{" "}
                  <strong className="font-semibold text-ink">desarrollo asistido por IA con Claude Code</strong>. El sitio arrancó como un export de Figma Make y evolucionó en código, con diseño y desarrollo en paralelo y cada cambio por ramas y pull requests. Las decisiones de diseño son mías; la IA implementa. Cada decisión visual se validó con heurísticas, feedback de otros diseñadores y principios de referentes del diseño.
                </p>
                <p>
                  <a href="https://github.com/Sofi-Alvarez/Portafolio-web" target="_blank" rel="noopener noreferrer"
                    data-ga-action="code_click" data-ga-category="CTA" data-ga-label="Código Portfolio"
                    className="inline-flex items-center gap-2 min-h-11 text-caption font-semibold text-link hover:underline">
                    <Github className="w-4 h-4" />
                    Ver el código en GitHub
                    <ExternalLink className="w-3.5 h-3.5" />
                  <span className="sr-only"> (se abre en una pestaña nueva)</span></a>
                </p>
                <div className="pt-2">
                  <p className="text-caption eyebrow text-ink-muted mb-4">Herramientas utilizadas</p>
                  <div className="flex flex-wrap gap-3">
                    <ToolChips names={TOOL_NAMES} />
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Rol",          value: "Product Designer & Design Engineer" },
                    { label: "Sector",       value: "Portfolio personal" },
                    { label: "Duración",     value: "2 semanas" },
                    { label: "Herramientas", value: "Figma Make · Claude Code · Lovable" },
                    { label: "Stack",        value: "React · TypeScript · Tailwind · Vercel" },
                    { label: "Resultado",    value: "De un HTML único de 33 MB a un sitio modular con 5 casos de estudio" },
                  ].map(({ label, value }, idx) => (
                    <motion.div key={label} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ duration: .55, delay: idx * .08 }}
                      whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(2,89,89,.12)" }}
                      className="bg-surface rounded-card p-4 shadow-sm border border-divider transition-shadow">
                      <p className="text-caption eyebrow text-ink-muted mb-1.5">{label}</p>
                      <p className="text-link text-caption font-semibold">{value}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Validation note */}
                <div className="rounded-inner border border-divider bg-surface p-4 mt-2">
                  <p className="eyebrow text-ink-muted mb-2">Método de validación</p>
                  <div className="space-y-1.5">
                    {[
                      "Heurísticas de Nielsen (10 principios)",
                      "Feedback de otros diseñadores",
                      "Principios de referentes del diseño (Norman, Rams)",
                    ].map((v) => (
                      <p key={v} className="text-caption text-ink-body flex items-start gap-2">
                        <span className="text-link mt-0.5 flex-shrink-0">✓</span>{v}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── STAR / LOGRO ────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-page">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <FadeSection>
            <p className="eyebrow text-accent-text mb-6">
              ★ Logro del proyecto
            </p>
            <blockquote className="text-title-sm sm:text-stat font-extrabold text-ink leading-snug mb-8">
              "Un HTML de 33 MB no podía mostrar criterio de diseño. Lo rehice como un sitio modular, con{" "}
              <span className="text-link">un solo sistema</span> para el home y los cinco casos, en 2 semanas."
            </blockquote>
            {/* STAR diagram */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {[
                { label: "Situación", desc: "Un HTML único de 33 MB, pesado de abrir y de mantener, que no mostraba proceso ni criterio de diseño" },
                { label: "Tarea",     desc: "Rediseñar y desarrollar el portfolio completo desde cero" },
                { label: "Acción",    desc: "Desarrollo asistido por IA con Claude Code + iteraciones heurísticas continuas" },
                { label: "Resultado", desc: "5 casos de estudio · Modo oscuro · Responsive · 2 semanas" },
              ].map(({ label, desc }) => (
                <div key={label} className="rounded-card bg-surface border border-line p-4 text-left">
                  <span className="eyebrow text-accent-text"><span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full bg-brand-orange mr-1.5 align-middle" />{label}</span>
                  <p className="text-ink-body text-body mt-1 leading-snug">{desc}</p>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── PROCESO ─────────────────────────────────────────────── */}
      <section id="metodologia" className="py-16 md:py-24 bg-page scroll-mt-20">
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <FadeSection className="text-center mb-12">
            <SectionTitle>Mi proceso de diseño</SectionTitle>
            <p className="text-ink-muted mt-3 max-w-lg mx-auto">5 etapas iterativas · Clic en cada nodo para ir a esa sección.</p>
          </FadeSection>
          <FadeSection delay={.1}><ProcessStepper steps={STEPS} /></FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          01 · EMPATIZAR
      ══════════════════════════════════════════════════════════ */}
      <section id="empatizar" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="01 · Empatizar" />
            <SectionTitle className="mb-3">Quien revisa un portfolio decide en segundos</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              El usuario más importante de este portfolio era yo misma, pero representando a todos los que llegarían después. Sin entrevistas formales ni encuestas, la investigación fue analítica: ¿qué necesita ver un reclutador de UX/UI en menos de 30 segundos? ¿Qué comunica un portfolio antes de que se lea una sola línea?
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              Se analizaron portfolios de referencia del sector para identificar patrones, errores comunes y oportunidades de diferenciación, sin copiar ni inventar datos.
            </p>
          </FadeSection>

          {/* User types */}
          <FadeSection delay={.05}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">¿Para quién se diseña?</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { Icon: Briefcase,      label: "Reclutadores",       color: "#025959", desc: "Evalúan en segundos si el candidato demuestra proceso y criterio. Necesitan claridad y jerarquía visual." },
                { Icon: Users,          label: "Clientes potenciales",color: "#FF8300", desc: "Buscan evidencia de que el diseñador resuelve problemas reales. Les importa el resultado y el razonamiento." },
                { Icon: Eye,            label: "Otros diseñadores",   color: "#4B5563", desc: "Valoran las decisiones técnicas, el design system y la coherencia entre secciones." },
              ].map(({ Icon, label, color, desc }, idx) => (
                <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: .5, delay: idx * .08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-card bg-surface border border-divider p-6 shadow-sm">
                  <div className={`w-12 h-12 rounded-inner flex items-center justify-center mb-4 ${accentOf(color).tint}`}>
                    <Icon aria-hidden="true" className={`w-6 h-6 ${accentOf(color).icon}`} />
                  </div>
                  <h4 className="font-semibold text-ink mb-2">{label}</h4>
                  <p className="text-ink-muted text-caption leading-normal">{desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeSection>

          {/* Benchmark note */}
          <FadeSection delay={.08}>
            <div className="rounded-card bg-tint border border-divider p-6">
              <h3 className="text-body-lg font-semibold text-ink-body mb-3">Benchmark de referencia</h3>
              <p className="text-ink-body text-caption leading-normal mb-4">
                Se analizaron portfolios de UX/UI designers del sector para identificar patrones de éxito y errores frecuentes. <strong className="font-semibold text-ink">No se inventó información:</strong> el análisis se basó en observación directa de portfolios disponibles públicamente al momento del diseño.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Patrón detectado",    desc: "La mayoría muestra resultados finales sin explicar el proceso de toma de decisiones." },
                  { title: "Oportunidad",         desc: "Mostrar el proceso completo, incluyendo los desafíos y errores, genera mayor confianza." },
                  { title: "Error frecuente",     desc: "Portfolios sin case studies detallados no demuestran criterio de diseño ante evaluadores." },
                  { title: "Diferenciador clave", desc: "Integrar narrativa STAR + diagramas + decisiones explícitas en cada proyecto." },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-3">
                    <span className="w-1.5 h-full min-h-[40px] rounded-full flex-shrink-0 bg-action/20" />
                    <div>
                      <p className="eyebrowr text-link mb-0.5">{title}</p>
                      <p className="text-ink-muted text-caption">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeSection>

          {/* Hallazgo */}
          <FadeSection delay={.1}>
            <div className="rounded-card p-6 text-center bg-action/5 border border-line">
              <p className="eyebrow text-link mb-2">Hallazgo central</p>
              <p className="text-ink-body text-body-lg font-semibold leading-normal max-w-2xl mx-auto">
                "Un portfolio que solo muestra resultados finales no demuestra criterio. Quienes evalúan talento necesitan ver proceso, decisiones y cómo se maneja la incertidumbre."
              </p>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          02 · DEFINIR
      ══════════════════════════════════════════════════════════ */}
      <section id="definir" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="02 · Definir" />
            <SectionTitle className="mb-3">Un caso por proyecto, con el proceso a la vista</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              Con el hallazgo central claro, se definió la estructura del portfolio en base a una premisa: cada proyecto debe contar una historia, no solo mostrar pantallas. La arquitectura de información responde a tres preguntas que se hace cualquier visitante al llegar.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              ¿Quién sos? → Sección de presentación. ¿Qué hacés? → Proyectos con contexto. ¿Cómo pensás? → Case studies con proceso completo.
            </p>
          </FadeSection>

          {/* 3 key areas */}
          <FadeSection delay={.05}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">3 áreas de enfoque</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { num: "01", title: "Identidad y presentación",         desc: "Quién soy, qué busco y por qué me dedico al diseño. Primera impresión en menos de 5 segundos." },
                { num: "02", title: "Showcase de proyectos",            desc: "Cards con contexto: rol, herramientas y descripción. Click para ir al proceso completo." },
                { num: "03", title: "Case studies con proceso real",    desc: "Narrativa STAR + 5 etapas de Design Thinking + diagramas. Proceso completo documentado." },
              ].map(({ num, title, desc }, idx) => (
                <motion.div key={num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: .5, delay: idx * .08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-card bg-surface border border-divider p-6 shadow-sm">
                  <span aria-hidden="true" className="text-stat font-extrabold mb-3 block text-ink-muted">{num}</span>
                  <h4 className="font-semibold text-ink mb-2 text-caption">{title}</h4>
                  <p className="text-ink-muted text-caption leading-normal">{desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeSection>

          {/* Callout */}
          <FadeSection delay={.07}>
            <div className="border-l-4 border-action rounded-r-xl p-5 bg-action/5">
              <p className="eyebrow text-link mb-1">Por qué esto importa</p>
              <p className="text-ink-body font-semibold">
                El portfolio no es una galería: es un argumento. Cada sección responde a una objeción no expresada del evaluador.
              </p>
            </div>
          </FadeSection>

          {/* Decisión descartada */}
          <FadeSection delay={.08}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">La decisión que descarté</h3>
            <div className="grid md:grid-cols-2 gap-5">
              <Card className="p-6">
                <p className="eyebrow text-ink-muted mb-2">Descartado · versión inicial</p>
                <p className="text-lead font-semibold text-ink mb-2">Un solo HTML de 33 MB</p>
                <p className="text-ink-body text-body leading-normal">
                  Todo en un archivo, con cada imagen incrustada. Era simple de publicar, pero pesaba demasiado para abrirse
                  rápido y cada cambio obligaba a volver a bajar todo. Un portfolio que tarda en abrir ya empezó mal el argumento.
                </p>
              </Card>
              <Card border="strong" className="p-6">
                <p className="eyebrow text-accent-text mb-2">Elegido · versión actual</p>
                <p className="text-lead font-semibold text-ink mb-2">Un sitio modular</p>
                <p className="text-ink-body text-body leading-normal">
                  Archivos separados y cacheables, cada caso de estudio se carga solo al entrar y las imágenes llegan al hacer scroll.
                  Las capturas pesadas de Figma se recodificaron a WebP, sin pérdida visible de calidad.
                </p>
              </Card>
            </div>
          </FadeSection>

          {/* IA Diagram */}
          <FadeSection delay={.1}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">Arquitectura de información</h3>
            <div className="rounded-card overflow-hidden border border-divider shadow-sm">
              <PortfolioIADiagram />
            </div>
            <p className="text-caption text-ink-muted mt-2 text-center">
              La sección "Portfolio" dentro de Proyectos (destacada en naranja) es el meta-proyecto que estás viendo ahora.
            </p>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          03 · IDEAR
      ══════════════════════════════════════════════════════════ */}
      <section id="idear" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="03 · Idear" />
            <SectionTitle className="mb-3">Un solo sistema para el home y los cinco casos</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              Antes de escribir una línea de código, se definieron los fundamentos visuales: un sistema de color basado en dos colores primarios complementarios, una tipografía única con alta legibilidad y un conjunto de microinteracciones coherentes. El resultado es el mismo Design System que aplico a mis proyectos de clientes.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              La decisión más importante de esta etapa fue el método: <strong className="font-semibold text-ink">desarrollo asistido por IA</strong>. El diseño y el desarrollo se hicieron en paralelo, con Claude Code como herramienta de implementación y el criterio de diseño de mi lado. Esto comprimió el ciclo de días a horas.
            </p>
          </FadeSection>

          {/* Design System visual */}
          <FadeSection delay={.06}>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Colors + Typography */}
              <div className="rounded-card border border-divider bg-tint p-8">
                <p className="eyebrow text-ink-muted mb-5">Paleta y tipografía</p>
                <div className="space-y-3 mb-6">
                  {[
                    { color: "#025959", name: "Teal principal",  hex: "#025959", use: "Accents, labels, CTAs" },
                    { color: "#FF8300", name: "Naranja acento",  hex: "#FF8300", use: "Highlights, roles, alerts" },
                    { color: "#4ecfcf", name: "Teal claro",      hex: "#4ecfcf", use: "Dark mode variant" },
                    { color: "#1f2937", name: "Gray oscuro",     hex: "#1f2937", use: "Texto principal dark" },
                  ].map(({ color, name, hex, use }) => (
                    <div key={hex} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-inner flex-shrink-0 shadow-sm" style={{ background: color }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-caption font-semibold text-ink-body">{name}</p>
                        <p className="text-caption text-ink-muted font-mono">{hex} | {use}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-divider pt-4">
                  <p className="eyebrow text-ink-muted mb-3">Tipografía</p>
                  <p className="text-stat font-semibold text-ink">Inter</p>
                  <p className="text-caption eyebrow text-ink-muted mt-0.5">Single family · Variable weight · Google Fonts</p>
                </div>
              </div>

              {/* Principles */}
              <div className="rounded-card border border-divider bg-tint p-8">
                <p className="eyebrow text-ink-muted mb-5">Principios aplicados</p>
                <div className="space-y-4">
                  {[
                    { Icon: Palette,         title: "Consistencia visual",     desc: "Mismo design system en los 5 casos de estudio y el home." },
                    { Icon: Smartphone,      title: "Mobile first",            desc: "Responsive design con breakpoints en sm / md / lg." },
                    { Icon: LayoutDashboard, title: "Dark mode nativo",        desc: "ThemeContext con persistencia; sin flash al cargar." },
                    { Icon: Code2,           title: "Microinteracciones",      desc: "Framer Motion para entradas, hovers y transiciones de página." },
                  ].map(({ Icon, title, desc }) => (
                    <div key={title} className="flex gap-3">
                      <div className="w-9 h-9 rounded-inner bg-action/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-link" />
                      </div>
                      <div>
                        <p className="text-caption font-semibold text-ink">{title}</p>
                        <p className="text-caption text-ink-muted leading-normal">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeSection>

          {/* Callout: desarrollo asistido por IA */}
          <FadeSection delay={.08}>
            <div className="border-l-4 border-brand-orange rounded-r-xl p-5 bg-brand-orange/5">
              <p className="eyebrow text-link mb-1">Decisión de diseño clave</p>
              <p className="text-ink-body font-semibold">
                Desarrollo asistido por IA no es "que la IA diseñe por mí": es usar IA como herramienta de implementación mientras el criterio, la arquitectura y las decisiones de diseño son mías. El resultado es el mismo; el ciclo es mucho más corto.
              </p>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          04 · PROTOTIPAR
      ══════════════════════════════════════════════════════════ */}
      <section id="prototipar" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="04 · Prototipar" />
            <SectionTitle className="mb-3">Construcción directa en código</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              El portfolio arrancó como un export de Figma Make y evolucionó directamente en React + TypeScript, sin un prototipo de alta fidelidad aparte. Diseño y desarrollo avanzaron en paralelo: boceto, especificación y prompt, Claude Code, resultado en el navegador, revisión de diseño y siguiente iteración, cada cambio en su rama y su pull request.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              <strong className="font-semibold text-ink">El prototipo ES el producto final.</strong> No hay un Figma embed en esta sección porque el portfolio que estás navegando ahora mismo es el entregable.
            </p>
          </FadeSection>

          {/* Diagrama del proceso */}
          <FadeSection delay={.05}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">Proceso de desarrollo asistido por IA</h3>
            <div className="rounded-card overflow-hidden border border-divider shadow-sm">
              <AIBuildDiagram />
            </div>
          </FadeSection>

          {/* Stack técnico */}
          <FadeSection delay={.07}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">Stack técnico</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { cat: "Framework",   items: ["React 18", "TypeScript", "Vite 6"] },
                { cat: "Estilos",     items: ["Tailwind CSS v4", "Inline styles (custom colors)"] },
                { cat: "Animaciones", items: ["Motion (motion/react v12)", "Radix UI"] },
                { cat: "Routing",     items: ["React Router · BrowserRouter"] },
                { cat: "Deploy",      items: ["Vercel", "Vercel Web Analytics"] },
                { cat: "AI Tools",    items: ["Claude Code", "Figma Make", "Lovable", "ChatGPT"] },
              ].map(({ cat, items }) => (
                <motion.div key={cat} whileHover={{ y: -3 }}
                  className="rounded-inner bg-surface border border-divider p-4 shadow-sm">
                  <p className="eyebrow text-link mb-2">{cat}</p>
                  {items.map((item) => (
                    <p key={item} className="text-caption text-ink-body">{item}</p>
                  ))}
                </motion.div>
              ))}
            </div>
          </FadeSection>

          {/* 3 Metrics */}
          <FadeSection delay={.09}>
            <div className="grid grid-cols-3 gap-5 text-center">
              {[
                { val: "5",      unit: "casos de estudio", sub: "completos y documentados" },
                { val: "2",      unit: "semanas",          sub: "de concepto a producto publicado" },
                // TODO: cifra ESTIMADA (medida en local). Re-medir sobre el sitio publicado, quitar "estimado" y actualizar junto con Projects.tsx (ver CLAUDE.md)
                { val: "275 KB", unit: "carga inicial", sub: "estimada, 35 % menos que antes" },
              ].map(({ val, unit, sub }) => (
                <motion.div key={unit} whileHover={{ scale: 1.04 }}
                  className="rounded-card bg-surface border border-divider p-6 shadow-sm">
                  <p className="text-stat font-extrabold text-link mb-1">{val}</p>
                  <p className="text-ink font-semibold text-caption">{unit}</p>
                  <p className="text-ink-muted text-caption mt-0.5">{sub}</p>
                </motion.div>
              ))}
            </div>
          </FadeSection>

          {/* Flow diagram */}
          <FadeSection delay={.1}>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="rounded-card bg-surface border border-divider p-6 shadow-sm">
                <p className="eyebrow text-link mb-4">5 componentes arquitectónicos</p>
                <ol className="space-y-3">
                  {[
                    { name: "Hero animado con Canvas",          desc: "Ondas generativas con requestAnimationFrame" },
                    { name: "ProjectCard con ToolBadge",        desc: "Hover tooltips + navegación a case study" },
                    { name: "CaseStudyNav con scroll tracking",  desc: "Pills que aparecen al pasar el proceso" },
                    { name: "ThemeContext con dark mode",        desc: "Toggle global persistente sin flash" },
                    { name: "Inline SVG con useTheme()",         desc: "Diagramas adaptativos al modo oscuro" },
                  ].map(({ name, desc }, i) => (
                    <li key={name} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full flex items-center justify-center text-caption font-semibold text-on-action flex-shrink-0 mt-0.5 bg-action">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-ink-body text-caption font-semibold">{name}</p>
                        <p className="text-ink-muted text-caption">{desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-card overflow-hidden border border-divider shadow-sm">
                <PortfolioFlowDiagram />
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          05 · PRUEBA
      ══════════════════════════════════════════════════════════ */}
      <section id="prueba" className="py-16 md:py-20 scroll-mt-20 bg-page">
        <div className="max-w-content mx-auto px-6 lg:px-12 space-y-12">
          <FadeSection>
            <StageLabel text="05 · Prueba" />
            <SectionTitle className="mb-3">Sin usuarios, validado con heurísticas y feedback de diseñadores</SectionTitle>
            <p className="text-ink-body max-w-2xl leading-normal">
              <strong className="font-semibold text-ink">No hay datos de testeo con usuarios reales.</strong> Este es un producto nuevo y aún no se realizaron pruebas formales con personas externas. La transparencia en este punto es una decisión de diseño: no inventar métricas que no existen.
            </p>
            <p className="text-ink-body max-w-2xl leading-normal mt-3">
              La validación se realizó a través de tres métodos alternativos que no requieren usuarios, pero sí criterio y referentes confiables.
            </p>
          </FadeSection>

          {/* Sin datos callout */}
          <FadeSection delay={.04}>
            <div className="rounded-card border-2 border-dashed border-divider p-6 bg-tint text-center">
              <p className="text-stat mb-3">🔬</p>
              <p className="font-semibold text-ink-body mb-1">Testeo con usuarios: no disponible</p>
              <p className="text-ink-muted text-caption max-w-lg mx-auto">
                Al momento de documentar este case study, no se dispone de datos de testeo formal con usuarios reales. Las iteraciones se realizaron con los tres métodos detallados a continuación.
              </p>
            </div>
          </FadeSection>

          {/* 3 Validation methods */}
          <FadeSection delay={.06}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">Métodos de validación utilizados</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  num: "01", title: "Heurísticas de Nielsen",
                  desc: "Se aplicaron los 10 principios heurísticos al portfolio. Los 4 con mayor impacto en la experiencia se documentan en la tabla de validación.",
                  color: "#025959",
                },
                {
                  num: "02", title: "Feedback de diseñadores",
                  desc: "Se compartió el portfolio en etapas con otros diseñadores UX/UI para recoger observaciones sobre jerarquía visual, legibilidad y flujo narrativo.",
                  color: "#FF8300",
                },
                {
                  num: "03", title: "Referentes del diseño",
                  desc: "Decisiones validadas contra principios de Don Norman (Design of Everyday Things), Dieter Rams (10 principios) y Jakob Nielsen (usabilidad).",
                  color: "#4B5563",
                },
              ].map(({ num, title, desc, color }, idx) => (
                <motion.div key={num} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: .5, delay: idx * .07 }}
                  whileHover={{ y: -3 }}
                  className="rounded-card border border-line p-5 bg-surface">
                  <span className={`eyebrow mb-2 block ${accentOf(color).text}`}>{num}</span>
                  <h4 className="font-semibold text-ink mb-2 text-caption">{title}</h4>
                  <p className="text-ink-muted text-caption leading-normal">{desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeSection>

          {/* Heurísticas table */}
          <FadeSection delay={.08}>
            <h3 className="text-body-lg font-semibold text-ink-body mb-4">Tabla de validación heurística</h3>
            <div className="rounded-card overflow-hidden border border-divider shadow-sm">
              <table className="w-full text-caption">
                <thead>
                  <tr className="text-left bg-tint">
                    <th className="px-4 py-3 text-ink-muted eyebrow">#</th>
                    <th className="px-4 py-3 text-ink-muted eyebrow">Heurística</th>
                    <th className="px-4 py-3 text-ink-muted eyebrow">Implementación</th>
                    <th className="px-4 py-3 text-ink-muted eyebrow">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { n: "H01", h: "Visibilidad del estado del sistema",  impl: "Nav pill indica sección activa; transiciones de página explícitas", s: "Cumple" },
                    { n: "H02", h: "Consistencia y estándares",           impl: "Design System unificado en todas las páginas y componentes", s: "Cumple" },
                    { n: "H03", h: "Prevención de errores",               impl: "Rutas claras, sin callejones sin salida; botón de retorno siempre visible", s: "Cumple" },
                    { n: "H04", h: "Reconocimiento antes que recuerdo",   impl: "Labels visibles, navegación accesible en todo momento", s: "Cumple" },
                  ].map(({ n, h, impl, s }, i) => (
                    <tr key={n} className={i % 2 === 0 ? "bg-surface" : "bg-tint"}>
                      <td className="px-4 py-3 font-mono text-caption font-semibold text-link">{n}</td>
                      <td className="px-4 py-3 font-semibold text-ink">{h}</td>
                      <td className="px-4 py-3 text-ink-body text-caption">{impl}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-full text-caption font-semibold bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400">✓ {s}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeSection>

          {/* Aprendizaje callout */}
          <FadeSection delay={.09}>
            <div className="border-l-4 border-action rounded-r-xl p-5 bg-action/5">
              <p className="eyebrow text-link mb-1">Aprendizaje</p>
              <p className="text-ink-body">
                Diseñar con desarrollo asistido por IA no elimina la necesidad de criterio: lo amplifica. Cada iteración que Claude Code genera necesita de quien sabe por qué una cosa funciona y otra no.
                <strong className="font-semibold"> La IA implementa. El diseñador decide.</strong>
              </p>
            </div>
          </FadeSection>

          {/* Próximos pasos */}
          <FadeSection delay={.09}>
            <div className="border-l-4 border-brand-orange rounded-r-xl p-5 bg-brand-orange/5">
              <p className="eyebrow text-link mb-1">Próximos pasos</p>
              <p className="text-ink-body">
                Testeo con usuarios reales · Métricas de engagement con Vercel Web Analytics · Pasar los colores de marca a tokens en theme.css · Sección de blog o reflexiones de diseño
              </p>
            </div>
          </FadeSection>

          {/* Impact banner */}
          <FadeSection delay={.12}>
            <Card className="p-8 text-center">
              <p className="text-lead sm:text-title-sm font-extrabold leading-normal text-ink">
                5 casos de estudio · Modo oscuro · Responsive · 2 semanas · Diseñado por mí, implementado con Claude Code
              </p>
              <p className="text-ink-body mt-3 max-w-xl mx-auto">
                Un portfolio vivo, hecho con las mismas herramientas que diseño para otros.
              </p>
            </Card>
          </FadeSection>

          {/* Quote */}
          <FadeSection delay={.13}>
            <blockquote className="border-l-4 border-brand-orange pl-6 py-2">
              <p className="text-body-lg italic text-ink-body leading-normal">
                "El mejor portfolio no es el más bonito: es el que demuestra cómo pensás cuando diseñás."
              </p>
            </blockquote>
          </FadeSection>
        </div>
      </section>

            <ContributionSection items={[
        { term: "Research", desc: "Análisis de cómo otros portfolios muestran (o no) su proceso, y de quién los revisa." },
        { term: "Arquitectura", desc: "Estructura del sitio: identidad, showcase de proyectos y casos de estudio con proceso real." },
        { term: "Design system", desc: "Tokens, componentes y reglas compartidos por el home y los cinco casos, con modo claro y oscuro." },
        { term: "Construcción", desc: "Desarrollo asistido por IA con Claude Code sobre React, TypeScript y Tailwind, publicado en Vercel." },
        { term: "Validación", desc: "Evaluación con heurísticas de Nielsen y feedback de otros diseñadores, sin usuarios reales." },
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
              data-ga-label="Contactar - Portfolio">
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
              <Button variant="secondary" size="md" onClick={() => navigate("/case-study/+bank")}>
                Ver Mas+ Bank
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
