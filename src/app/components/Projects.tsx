import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowUpRight, Star } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import iupiPort   from "../../imports/iupicont.webp";
import bookiePort  from "../../imports/Bookiecont.webp";
import bankPort    from "../../imports/Masbankcont.webp";
import vibeDesign1 from "../../imports/Portfolio vibe-design1.webp";
import milestonePort from "../../imports/portadam2.webp";

/* ══════════════════════════════════════════════════════════
   PROJECT DATA
   Orden de cada tarjeta: métodos (etiquetas), título, qué hice (máx. 25 palabras),
   resultado destacado (cifra y leyenda) y el enlace al caso. Todo sale de los casos de estudio.
══════════════════════════════════════════════════════════ */
interface ProjectDef {
  slug: string;
  title: string;
  /* Resultado destacado: la cifra o dato clave y su leyenda (juntas dicen el resultado completo) */
  result: { figure: string; caption: string };
  description: string;
  tags: string[];
  /* Herramientas elegidas para cada proyecto. Por ahora no se muestran en la card (el nombre coincide con el de ToolGlyph). */
  tools: string[];
  image: string;
  /* "contain": la portada se ve completa con margen (mockup sobre fondo transparente); "cover": llena la tarjeta */
  fit: "contain" | "cover";
}

const PROJECTS: ProjectDef[] = [
  {
    slug: "/case-study/milestone",
    title: "Finanzas personales",
    result: { figure: "6,55/7", caption: "facilidad percibida en el flujo más complejo" },
    description:
      "Las apps asumen disciplina perfecta. Diseñé un Home que recibe a quien volvió con una invitación a ajustar su meta, sin números en rojo.",
    tags: ["Research", "Testing", "Spec-driven"],
    tools: ["Figma", "Claude Code", "Lovable"],
    image: milestonePort,
    fit: "contain",
  },
  {
    slug: "/case-study/iupi",
    title: "Fintech inversión y cripto",
    result: { figure: "2", caption: "ecosistemas integrados" },
    description:
      "Vi que las billeteras no ofrecían inversión. Diseñé el recorrido para quien no se define inversor: registro, onboarding, dashboard, capitales y cripto.",
    tags: ["Agile/Scrum", "Dashboard", "Handoff"],
    tools: ["Figma", "Illustrator", "Lápiz y Papel"],
    image: iupiPort,
    fit: "cover",
  },
  {
    slug: "/case-study/portfolio",
    title: "Sitio web personal",
    /* TODO: re-medir la carga inicial al terminar el rediseño (225 KB vs 33 MB ≈ -99%) */
    result: { figure: "-99%", caption: "de carga inicial, antes un HTML de 33 MB" },
    description:
      "Diseñé el sitio y dirigí su implementación con Claude Code: las decisiones de diseño son mías y la IA implementa, con ramas y pull requests.",
    tags: ["Desarrollo asistido por IA", "Accesibilidad", "Responsive"],
    tools: ["Figma Make", "Claude Code", "Lovable"],
    image: vibeDesign1,
    fit: "cover",
  },
  {
    slug: "/case-study/+bank",
    title: "Banca digital",
    result: { figure: "5", caption: "flujos críticos en Mobile y Desktop" },
    description:
      "Diseñé acceso biométrico, transferencias simples y perfiles Individual y Empresa en un mismo dispositivo, con un Design System modular en Figma.",
    tags: ["Prototipado", "Responsive", "Arquitectura de información"],
    tools: ["Figma", "Illustrator", "Photoshop", "Lápiz y Papel"],
    image: bankPort,
    fit: "cover",
  },
  {
    slug: "/case-study/bookie",
    title: "App de lectura inmersiva",
    result: { figure: "Top 2", caption: "equipos finalistas del hackathon" },
    description:
      "Traduje la visión del cliente en flujos concretos: realicé un benchmark y diseñé 4 flujos críticos, la marca y un UI Kit.",
    tags: ["Benchmark", "UI Kit", "Prototipado"],
    tools: ["Figma", "Photoshop", "DALL·E", "Midjourney"],
    image: bookiePort,
    fit: "cover",
  },
];

/* Campo de estrellas fijo del fondo de la sección: [tamaño px, x %, y %, opacidad] */
const STARS: [number, number, number, number][] = [
  [1.2, 4, 9, 0.9], [1, 9, 41, 0.7], [1.4, 13, 77, 0.8], [1, 19, 22, 0.6], [1.2, 23, 58, 0.8],
  [1, 27, 91, 0.7], [1.4, 33, 12, 0.85], [1, 37, 47, 0.6], [1.2, 42, 70, 0.8], [1, 46, 30, 0.7],
  [1.4, 51, 84, 0.8], [1, 56, 6, 0.6], [1.2, 61, 53, 0.85], [1, 66, 26, 0.7], [1.4, 71, 79, 0.8],
  [1, 76, 40, 0.6], [1.2, 81, 14, 0.8], [1, 86, 66, 0.7], [1.4, 91, 35, 0.85], [1, 96, 88, 0.6],
];
export const starField = (rgb: string) =>
  STARS.map(([r, x, y, a]) => `radial-gradient(${r}px ${r}px at ${x}% ${y}%, rgba(${rgb}, ${a}), transparent)`).join(", ");
/* Cielo de estrellas fijas según el tema. En oscuro, las 20 blancas de siempre. En claro, más densas (≈ 3 veces más)
   y con los colores del hero: grises, teal y naranja, más grandes y opacas para que se noten sobre el fondo claro.
   `seed` hace que cada sección tenga su propio reparto. */
const LIGHT_STAR_RGB = ["75,90,90", "75,90,90", "120,135,135", "2,89,89", "232,111,0"];
const LIGHT_STAR_COUNT = 64;
const lightStars = (seed: number) => {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: LIGHT_STAR_COUNT }, (_, i) => {
    const r = (1.5 + rnd() * 1.3).toFixed(1);
    const a = (0.55 + rnd() * 0.4).toFixed(2);
    return `radial-gradient(${r}px ${r}px at ${(rnd() * 100).toFixed(1)}% ${(rnd() * 100).toFixed(1)}%, rgba(${LIGHT_STAR_RGB[i % 5]},${a}), transparent)`;
  }).join(", ");
};
export const skyStars = (isDark: boolean, seed = 1) =>
  isDark
    ? STARS.map(([r, x, y, a]) => `radial-gradient(${r}px ${r}px at ${x}% ${y}%, rgba(255,255,255,${(a * 0.7).toFixed(2)}), transparent)`).join(", ")
    : lightStars(seed);
const BAR_GRADIENT = ["#014040", "#3D8F86", "#FF8300"];
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER_DELAY_MS = 150;

/* ══════════════════════════════════════════════════════════
   ETIQUETA DE MÉTODO
══════════════════════════════════════════════════════════ */
function TagChip({ label }: { label: string }) {
  return (
    <li className="inline-flex items-center h-[26px] px-2.5 rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700/85 text-xs font-semibold text-gray-800 dark:text-gray-100 whitespace-nowrap">
      {label}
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
   · Abierto y cerrado comparten el mismo panel liso (blanco / superficie oscura) y la barra de degradado.
     Desktop: la barra queda siempre a la izquierda. Mobile: a la izquierda al cerrar, y arriba al abrirse.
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
  /* Demora corta antes de abrir con el cursor, para que pasar por encima no abra paneles sin querer */
  const hoverTimer = useRef<number | null>(null);
  const clearHover = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };
  useEffect(() => clearHover, []);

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
        const contentId = `proyecto-${i}`;
        return (
          <article
            key={project.slug}
            onPointerEnter={() => {
              clearHover();
              if (!open && isDesktop && canHover) hoverTimer.current = window.setTimeout(() => openPanel(i, false), HOVER_DELAY_MS);
            }}
            onPointerLeave={clearHover}
            className={[
              "relative overflow-hidden rounded-3xl border md:min-w-0",
              `transition-[flex,height,background-color,border-color] duration-[800ms] ${EASE}`,
              "bg-white dark:bg-[#101C1C] border-[#E5E7EB] dark:border-[#1E3434]",
              open ? "md:flex-[8_1_0%]" : "md:flex-[1_1_0%]",
            ].join(" ")}
            style={{
              height: isDesktop ? undefined : open ? heights[i] || "auto" : 84,
            }}
          >
            {/* Barra de degradado a la izquierda: siempre visible en desktop. En mobile está a la izquierda
                mientras la tira está cerrada y, al abrirse, pasa arriba (barra horizontal). */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 left-0 top-0 h-full w-3 transition-opacity duration-[400ms] ${open ? "opacity-0 md:opacity-100" : "opacity-100"}`}
              style={{ background: `linear-gradient(to bottom, ${BAR_GRADIENT.join(", ")})` }}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 left-0 top-0 h-3 w-full md:hidden transition-opacity duration-[400ms] ${open ? "opacity-100" : "opacity-0"}`}
              style={{ background: `linear-gradient(to right, ${BAR_GRADIENT.join(", ")})` }}
            />

            {/* Tira cerrada: número y título vertical, en el color de texto del panel (la barra ocupa 12 px a la izquierda) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 text-[#111827] dark:text-white transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}
            >
              <span className="absolute left-[34px] top-1/2 -translate-y-1/2 md:left-[calc(50%+6px)] md:-translate-x-1/2 md:top-[18px] md:translate-y-0 text-2xl font-black tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute left-[74px] top-1/2 -translate-y-1/2 text-lg font-bold whitespace-nowrap md:left-[calc(50%+6px)] md:top-auto md:bottom-[22px] md:-translate-x-1/2 md:translate-y-0 md:[writing-mode:vertical-rl] md:rotate-180">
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
                "flex flex-col md:absolute md:inset-y-0 md:left-0 md:py-9 md:pl-11 md:pr-9 md:gap-5",
                `transition-opacity duration-[400ms] ${open ? "opacity-100 delay-[250ms]" : "opacity-0 pointer-events-none"}`,
              ].join(" ")}
              style={{ width: isDesktop ? openWidth : undefined }}
            >
              <div className="flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-7 md:flex-1 md:min-h-0">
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
                <ul aria-label="Métodos" className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <TagChip key={tag} label={tag} />
                  ))}
                </ul>
                <h3
                  ref={(el) => { titleRefs.current[i] = el; }}
                  tabIndex={-1}
                  className="text-2xl md:text-3xl font-semibold leading-tight text-[#111827] dark:text-white outline-none"
                >
                  {project.title}
                </h3>
                <p className="text-base leading-relaxed text-[#1F2937]/90 dark:text-[#E5E7EB]/90">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 w-full min-w-0 mt-4">
                  <span className="sr-only">Resultado: </span>
                  <span className="inline-flex items-center gap-2">
                    <Star className="w-[30px] h-[30px] shrink-0 text-[#FF8300]" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-[2.3rem] leading-none font-extrabold tracking-tight text-[#111827] dark:text-white">
                      {project.result.figure}
                    </span>
                  </span>
                  <span className="flex-1 basis-[130px] min-w-0 border-l-[3px] border-[#FF8300] pl-2.5 text-[0.85rem] font-semibold leading-snug text-[#1F2937] dark:text-[#E5E7EB]">
                    {project.result.caption}
                  </span>
                </div>
              </div>
              </div>

              {/* Pie del panel: botón Ver caso */}
              <div className="flex items-center justify-start border-t border-[#E5E7EB] dark:border-[#1E3434] px-[22px] pt-4 pb-6 md:px-0 md:pb-0">
                <Link
                  to={project.slug}
                  tabIndex={open ? 0 : -1}
                  aria-label={`Ver caso de estudio: ${project.title}`}
                  data-ga-action="project_click"
                  data-ga-category="Projects"
                  data-ga-label={project.title}
                  className="group inline-flex items-center gap-2 text-[15.5px] font-bold text-[#111827] dark:text-white transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8300] focus-visible:ring-offset-2"
                >
                  Ver caso
                  <span className="grid place-items-center w-[2.4em] h-[2.4em] rounded-full bg-[#FF8300] text-[#1b0f00] transition-[box-shadow,transform,background-color] duration-300 group-hover:bg-[#FF9A33] group-hover:scale-110 group-hover:shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                    <ArrowUpRight className="w-[1em] h-[1em] transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" strokeWidth={2.4} aria-hidden="true" />
                  </span>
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
   El fondo es el mismo color con el que termina el hero, en claro y en oscuro, con estrellas fijas.
══════════════════════════════════════════════════════════ */
export function Projects() {
  const { isDark } = useTheme();

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: isDark ? "#041010" : "#E8EFEF" }}
    >
      {/* Fondo: campo de estrellas denso y fijo (sin animación), con un fundido arriba para empalmar con el hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: skyStars(isDark, 1),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[130px]"
        style={{ background: `linear-gradient(to bottom, ${isDark ? "#041010" : "#E8EFEF"}, transparent)` }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1313] dark:text-white">
            Proyectos seleccionados
          </h2>
        </motion.div>

        <ProjectAccordion />
      </div>
    </section>
  );
}
