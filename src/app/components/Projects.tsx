import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { SiFigma, SiFlutter, SiFirebase, SiReact } from "react-icons/si";
import { PenLine } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { ToolGlyph } from "./ui/ToolGlyph";
import iupiPort   from "../../imports/iupicont.webp";
import bookiePort  from "../../imports/Bookiecont.webp";
import bankPort    from "../../imports/Masbankcont.webp";
import vibeDesign1 from "../../imports/Portfolio vibe-design1.webp";
import milestonePort from "../../imports/portadam2.webp";

/* ══════════════════════════════════════════════════════════
   TOOL DEFINITIONS
══════════════════════════════════════════════════════════ */
type ToolDef =
  | { type: "icon"; label: string; Icon: React.ElementType; color: string }
  | { type: "text"; label: string; abbr: string;            color: string };

const TOOLS: Record<string, ToolDef> = {
  Figma:       { type: "icon", label: "Figma",         Icon: SiFigma,  color: "#1ABCFE" },
  Photoshop:   { type: "text", label: "Photoshop",     abbr: "Ps",     color: "#31A8FF" },
  Illustrator: { type: "text", label: "Illustrator",   abbr: "Ai",     color: "#FF9A00" },
  PenLine:     { type: "icon", label: "Lápiz y Papel", Icon: PenLine,  color: "#6B7280" },
  DALLE:       { type: "text", label: "DALL·E",        abbr: "DL",     color: "#10A37F" },
  Midjourney:  { type: "text", label: "Midjourney",    abbr: "MJ",     color: "#1A1A2E" },
  FigmaMake:   { type: "icon", label: "Figma Make",    Icon: SiFigma,  color: "#8B5CF6" },
  ClaudeCode:  { type: "text", label: "Claude Code",   abbr: "CC",     color: "#CC785C" },
  Lovable:     { type: "text", label: "Lovable",       abbr: "Lv",     color: "#A855F7" },
  ChatGPT:     { type: "text", label: "ChatGPT",       abbr: "GPT",    color: "#10A37F" },
  Flutter:     { type: "icon", label: "Flutter",       Icon: SiFlutter,  color: "#02569B" },
  Firebase:    { type: "icon", label: "Firebase",      Icon: SiFirebase, color: "#FFCA28" },
  React:       { type: "icon", label: "React",         Icon: SiReact,    color: "#61DAFB" },
};

/* ══════════════════════════════════════════════════════════
   PROJECT DATA
══════════════════════════════════════════════════════════ */
interface ProjectDef {
  slug: string;
  title: string;
  badge: string;
  role: string;
  description: string;
  image: string;
  tools: string[];
  accentColor: string;
  /* "contain": la portada se ve completa con margen (mockup sobre fondo transparente); "cover": llena la tarjeta */
  fit: "contain" | "cover";
}

const PROJECTS: ProjectDef[] = [
  {
    slug: "/case-study/milestone",
    title: "Milestone: registro financiero sin culpa",
    badge: "App propia en producción",
    role: "Product Designer & Design Engineer",
    description:
      "Una app de finanzas personales para quien dejó de registrar sus gastos y quiere volver sin culpa. De punta a punta: research, diseño, construcción con Claude Code en Flutter y testing con usuarios. SEQ 6.55/7 en el flujo más complejo y un bug crítico detectado antes de publicar.",
    image: milestonePort,
    tools: ["Figma", "ClaudeCode", "Lovable", "Flutter", "Firebase", "PenLine"],
    accentColor: "#4A4E78",
    fit: "contain",
  },
  {
    slug: "/case-study/iupi",
    title: "IUPI: fintech de ahorro e inversión",
    badge: "No Country · MVP en 5 semanas",
    role: "Diseñadora UX/UI",
    description:
      "Una app que simplifica la inversión: capitales y cripto en un mismo lugar, diseñada para que cualquier usuario pueda operar con confianza.",
    image: iupiPort,
    tools: ["Figma", "Illustrator", "Photoshop", "PenLine"],
    accentColor: "#004AAC",
    fit: "cover",
  },
  {
    slug: "/case-study/portfolio",
    title: "Portfolio Web: diseñado y programado",
    badge: "Desarrollo asistido por IA",
    role: "Product Designer & Design Engineer",
    description:
      "El portfolio que estás viendo, diseñado por mí e implementado con Claude Code en 2 semanas. React y TypeScript, design system propio, modo claro y oscuro, responsive y 5 casos de estudio completos.",
    image: vibeDesign1,
    tools: ["FigmaMake", "PenLine", "ClaudeCode", "Lovable", "ChatGPT", "React"],
    accentColor: "#025959",
    fit: "cover",
  },
  {
    slug: "/case-study/+bank",
    title: "Mas+ Bank: banca responsive",
    badge: "No Country",
    role: "Diseñadora UX/UI",
    description:
      "Un banco digital pensado para la vida cotidiana: transferencias seguras y simples, accesibles desde cualquier dispositivo sin fricciones.",
    image: bankPort,
    tools: ["Figma", "Illustrator", "Photoshop", "PenLine"],
    accentColor: "#025959",
    fit: "cover",
  },
  {
    slug: "/case-study/bookie",
    title: "Bookie: lectura geolocalizada",
    badge: "Hackathon · Finalista",
    role: "Diseñadora UX/UI",
    description:
      "Una app de lectura donde cada capítulo se desbloquea al llegar a un lugar físico. Hackathon de No Country con un equipo de 8 personas, donde quedamos finalistas.",
    image: bookiePort,
    tools: ["Figma", "Photoshop", "PenLine", "DALLE", "Midjourney"],
    accentColor: "#FF8300",
    fit: "cover",
  },
];

/* Tiras del acordeón: degradado de teal a naranja. La tinta de cada una es la de mayor contraste (≥ 4.5:1) */
const STRIPS = [
  { bg: "#014040", ink: "#FFFFFF" },
  { bg: "#025959", ink: "#FFFFFF" },
  { bg: "#3D8F86", ink: "#111827" },
  { bg: "#E8933A", ink: "#111827" },
  { bg: "#FF8300", ink: "#111827" },
];
const BAR_GRADIENT = ["#014040", "#3D8F86", "#FF8300"];
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* ══════════════════════════════════════════════════════════
   TOOL CHIP — ícono + nombre visible (el tooltip no aparece en touch ni con teclado)
══════════════════════════════════════════════════════════ */
function ToolChip({ toolKey }: { toolKey: string }) {
  const def = TOOLS[toolKey];
  if (!def) return null;
  return (
    <li className="inline-flex items-center gap-1.5 h-7 px-2 rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700/85 text-xs font-medium text-gray-700 dark:text-gray-200 whitespace-nowrap">
      <ToolGlyph name={def.label} className="w-3.5 h-3.5" />
      {def.label}
    </li>
  );
}

/* ══════════════════════════════════════════════════════════
   HOOKS
══════════════════════════════════════════════════════════ */
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

/* ══════════════════════════════════════════════════════════
   ACORDEÓN DE PROYECTOS
   · Desktop: fila horizontal. El panel abierto ocupa 8 partes y cada tira 1.
   · Mobile: columna. Tiras de 84 px y el abierto crece según su contenido.
   · Se abre al pasar el cursor (solo con mouse), al hacer clic/toque o con Enter y Espacio.
   · Panel abierto neutro (blanco / superficie oscura) con barra de degradado
     (a la izquierda en desktop, arriba en mobile) y la tarjeta de la portada.
══════════════════════════════════════════════════════════ */
function ProjectAccordion() {
  const { isDark } = useTheme();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const canHover = useMediaQuery("(hover: hover)");
  const [active, setActive] = useState(0);
  const [rowW, setRowW] = useState(1056);
  const [heights, setHeights] = useState<number[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const focusAfter = useRef<number | null>(null);

  /* Ancho de la fila: el contenido del panel abierto tiene ancho fijo y el panel lo recorta mientras crece */
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setRowW(el.clientWidth));
    ro.observe(el);
    setRowW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  const openWidth = (8 * (rowW - 48)) / 12;

  /* Mobile: altura del panel abierto = altura de su contenido (para poder animarla) */
  useLayoutEffect(() => {
    if (isDesktop) return;
    setHeights(contentRefs.current.map((el) => (el ? el.offsetHeight : 0)));
  }, [isDesktop, rowW]);

  /* Al abrir con clic, toque o teclado, el foco pasa al título del panel (el botón de la tira desaparece) */
  useEffect(() => {
    if (focusAfter.current === null) return;
    titleRefs.current[focusAfter.current]?.focus({ preventScroll: true });
    focusAfter.current = null;
  }, [active]);

  const openPanel = (i: number, moveFocus: boolean) => {
    if (i === active) return;
    if (moveFocus) focusAfter.current = i;
    setActive(i);
  };

  return (
    <div ref={rowRef} className="flex flex-col md:flex-row gap-3 md:h-[600px]">
      {PROJECTS.map((project, i) => {
        const open = i === active;
        const strip = STRIPS[i];
        const contentId = `proyecto-${i}`;
        return (
          <article
            key={project.slug}
            onPointerEnter={() => { if (!open && isDesktop && canHover) openPanel(i, false); }}
            className={[
              "relative overflow-hidden rounded-3xl border md:min-w-0",
              `transition-[flex,height,background-color,border-color] duration-[800ms] ${EASE}`,
              open
                ? "md:flex-[8_1_0%] bg-white dark:bg-[#101C1C] border-[#E5E7EB] dark:border-[#1E3434]"
                : "md:flex-[1_1_0%] border-transparent",
            ].join(" ")}
            style={{
              backgroundColor: open ? undefined : strip.bg,
              height: isDesktop ? undefined : open ? heights[i] || "auto" : 84,
            }}
          >
            {/* Barra de degradado: detalle exterior del panel abierto */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 left-0 top-0 h-3 w-full md:h-full md:w-3 transition-opacity duration-[400ms] ${open ? "opacity-100" : "opacity-0"}`}
              style={{
                background: `linear-gradient(${isDesktop ? "to bottom" : "to right"}, ${BAR_GRADIENT.join(", ")})`,
              }}
            />

            {/* Tira cerrada: número y título vertical */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}
              style={{ color: strip.ink }}
            >
              <span className="absolute left-[22px] top-1/2 -translate-y-1/2 md:top-[18px] md:translate-y-0 text-2xl font-black tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute left-[62px] top-1/2 -translate-y-1/2 text-lg font-bold whitespace-nowrap md:left-1/2 md:top-auto md:bottom-[22px] md:-translate-x-1/2 md:translate-y-0 md:[writing-mode:vertical-rl] md:rotate-180">
                {project.title.split(":")[0]}
              </span>
            </div>

            {/* Botón de la tira: el único punto de tab de un panel cerrado */}
            {!open && (
              <button
                type="button"
                aria-expanded={false}
                aria-controls={contentId}
                onClick={() => openPanel(i, true)}
                className="absolute inset-0 z-20 rounded-3xl cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8300] focus-visible:ring-inset"
              >
                <span className="sr-only">Abrir {project.title}</span>
              </button>
            )}

            {/* Contenido del panel abierto: ficha + tarjeta. En desktop tiene ancho fijo y se recorta mientras crece */}
            <div
              id={contentId}
              ref={(el) => { contentRefs.current[i] = el; }}
              aria-hidden={!open}
              className={[
                "flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-7 md:absolute md:inset-y-0 md:left-0 md:py-9 md:pl-11 md:pr-9",
                `transition-opacity duration-[400ms] ${open ? "opacity-100 delay-[250ms]" : "opacity-0 pointer-events-none"}`,
              ].join(" ")}
              style={{ width: isDesktop ? openWidth : undefined }}
            >
              {/* Tarjeta: mobile arriba y de borde a borde, con la misma proporción 4:3 que en desktop */}
              <div className="order-1 md:order-2 w-full aspect-[4/3] bg-[#F3F4F6] md:rounded-3xl overflow-hidden md:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={project.image}
                  alt=""
                  className={`w-full h-full ${project.fit === "contain" ? "object-contain p-[6%]" : "object-cover"}`}
                />
              </div>

              <div className="order-2 md:order-1 flex flex-col items-start gap-2.5 p-[22px] pb-6 md:p-0 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide bg-[#FF8300] text-[#111827]">
                  {project.badge}
                </span>
                <h3
                  ref={(el) => { titleRefs.current[i] = el; }}
                  tabIndex={-1}
                  className="text-2xl md:text-3xl font-bold leading-tight text-[#111827] dark:text-white outline-none"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[#1F2937]/85 dark:text-[#E5E7EB]/85">{project.role}</p>
                <p className="text-sm leading-[1.625] text-[#1F2937]/90 dark:text-[#E5E7EB]/90">
                  {project.description}
                </p>
                <ul aria-label="Herramientas" className="flex flex-wrap gap-1.5">
                  {project.tools.map((key) => (
                    <ToolChip key={key} toolKey={key} />
                  ))}
                </ul>
                <Link
                  to={project.slug}
                  tabIndex={open ? 0 : -1}
                  aria-label={`Ver caso de estudio: ${project.title}`}
                  data-ga-action="project_click"
                  data-ga-category="Projects"
                  data-ga-label={project.title}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] dark:text-white hover:gap-2.5 transition-all rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8300] focus-visible:ring-offset-2"
                >
                  Ver caso <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   SECTION EXPORT
   El fondo es el mismo color con el que termina el hero, en claro y en oscuro.
══════════════════════════════════════════════════════════ */
export function Projects() {
  const { isDark } = useTheme();

  return (
    <section
      id="projects"
      className="py-16 md:py-24"
      style={{ backgroundColor: isDark ? "#041010" : "#E8EFEF" }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl text-[#0A1313] dark:text-white">
            Proyectos seleccionados
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg text-[#364646] dark:text-[#DCE6E6] leading-relaxed">
            Combino UX Research, diseño de producto e IA para crear experiencias útiles y centradas en las personas.
          </p>
        </motion.div>

        <ProjectAccordion />
      </div>
    </section>
  );
}
