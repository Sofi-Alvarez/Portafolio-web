import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { CircleLink } from "./ds/CircleLink";
import { ArrowUpRight, Star } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import iupiPort   from "../../imports/iupicont.webp";
import bookiePort  from "../../imports/Bookiecont.webp";
import bankPort    from "../../imports/Masbankcont.webp";
import vibeDesign1 from "../../imports/Portfolio vibe-design1.webp";
import milestonePort from "../../imports/portadam2.webp";
import { Card } from "./ds/Card";
import { Chip } from "./ds/Chip";
import { SectionTitle } from "./ds/SectionHeading";
import { Container } from "./ds/Container";
import { trackEvent } from "../../utils/analytics";
import { useTrackChange } from "../../hooks/useTrackChange";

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
    /* TODO: cifra ESTIMADA (~274 KB medidos en local vs ~430 KB del sitio anterior). Re-medir sobre el sitio publicado y quitar "estimado" (ver CLAUDE.md) */
    result: { figure: "-35%", caption: "de carga inicial vs. la versión anterior del sitio (estimado)" },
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
/* Cielo de estrellas fijas según el tema, con la misma densidad en ambos (64 por sección, ≈ 3 veces las 20 de antes).
   En oscuro son blancas. En claro tienen los colores del hero (grises, teal y naranja) y son más grandes y opacas
   para que se noten sobre el fondo claro. `seed` hace que cada sección tenga su propio reparto. */
const LIGHT_STAR_RGB = ["75,90,90", "75,90,90", "120,135,135", "2,89,89", "232,111,0"];
const STAR_COUNT = 64;
export const skyStars = (isDark: boolean, seed = 1) => {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: STAR_COUNT }, (_, i) => {
    const r = (isDark ? 1.1 + rnd() * 1.2 : 1.5 + rnd() * 1.3).toFixed(1);
    const a = (0.5 + rnd() * 0.45).toFixed(2);
    const rgb = isDark ? "255,255,255" : LIGHT_STAR_RGB[i % 5];
    return `radial-gradient(${r}px ${r}px at ${(rnd() * 100).toFixed(1)}% ${(rnd() * 100).toFixed(1)}%, rgba(${rgb},${a}), transparent)`;
  }).join(", ");
};
const BAR_GRADIENT = ["#014040", "#3D8F86", "#FF8300"];
const EASE = "ease-standard";
const HOVER_DELAY_MS = 150;

/* ══════════════════════════════════════════════════════════
   ETIQUETA DE MÉTODO
══════════════════════════════════════════════════════════ */
function TagChip({ label }: { label: string }) {
  return (
    <Chip as="li" variant="tag">
      {label}
    </Chip>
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
  /* Portadas pedidas: solo la del panel abierto al cargar. Las demás se piden cuando hay intención de abrirlas
     (cursor encima, foco o apertura), para no descargar en la carga inicial imágenes de paneles cerrados. */
  const [wanted, setWanted] = useState<number[]>([0]);
  const want = (i: number) => setWanted((w) => (w.includes(i) ? w : [...w, i]));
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

  /* Mobile: altura del panel abierto = altura de su contenido (para poder animarla).
     Se mide con un ResizeObserver: la lectura llega con el layout ya hecho, sin forzar un recálculo
     síncrono de los cinco paneles al montar, y además sigue los cambios de ancho y de contenido. */
  useEffect(() => {
    if (isDesktop) return;
    const els = contentRefs.current.filter((el): el is HTMLDivElement => !!el);
    const ro = new ResizeObserver(() => {
      const next = contentRefs.current.map((el) => (el ? el.offsetHeight : 0));
      setHeights((prev) => (prev.length === next.length && prev.every((h, i) => h === next[i]) ? prev : next));
    });
    els.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [isDesktop]);

  /* Al abrir con clic, toque o teclado, el foco pasa al título del panel (el botón de la tira desaparece) */
  useEffect(() => {
    if (focusAfter.current === null) return;
    titleRefs.current[focusAfter.current]?.focus({ preventScroll: true });
    focusAfter.current = null;
  }, [active]);

  useTrackChange(active, (i) => trackEvent("project_open", { project_title: PROJECTS[i].title }));

  const openPanel = (i: number, moveFocus: boolean) => {
    if (i === active) return;
    if (moveFocus) focusAfter.current = i;
    want(i);
    setActive(i);
  };

  return (
    <div ref={rowRef} className="flex flex-col md:flex-row gap-3 md:h-[600px]">
      {PROJECTS.map((project, i) => {
        const open = i === active;
        const contentId = `proyecto-${i}`;
        return (
<Card as="article" border="divider"
            key={project.slug}
            onFocus={() => want(i)}
            onPointerEnter={() => {
              want(i);
              clearHover();
              if (!open && isDesktop && canHover) hoverTimer.current = window.setTimeout(() => openPanel(i, false), HOVER_DELAY_MS);
            }}
            onPointerLeave={clearHover}
            className={[
              "relative overflow-hidden md:min-w-0",
              `transition-[flex,height,background-color,border-color] duration-[800ms] ${EASE}`,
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
              className={`pointer-events-none absolute z-(--z-content) left-0 top-0 h-full w-3 transition-opacity duration-(--duration-slow) ${open ? "opacity-0 md:opacity-100" : "opacity-100"}`}
              style={{ background: `linear-gradient(to bottom, ${BAR_GRADIENT.join(", ")})` }}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-(--z-content) left-0 top-0 h-3 w-full md:hidden transition-opacity duration-(--duration-slow) ${open ? "opacity-100" : "opacity-0"}`}
              style={{ background: `linear-gradient(to right, ${BAR_GRADIENT.join(", ")})` }}
            />

            {/* Tira cerrada: número y título vertical, en el color de texto del panel (la barra ocupa 12 px a la izquierda) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 text-ink transition-opacity duration-(--duration-base) ${open ? "opacity-0" : "opacity-100"}`}
            >
              <span className="absolute left-[34px] top-1/2 -translate-y-1/2 md:left-[calc(50%+6px)] md:-translate-x-1/2 md:top-[18px] md:translate-y-0 text-title-sm font-extrabold tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute left-[74px] top-1/2 -translate-y-1/2 text-body-lg font-semibold whitespace-nowrap md:left-[calc(50%+6px)] md:top-auto md:bottom-[22px] md:-translate-x-1/2 md:translate-y-0 md:[writing-mode:vertical-rl] md:rotate-180">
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
                className="absolute inset-0 z-(--z-raised) rounded-card cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange focus-visible:ring-inset"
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
                `transition-opacity duration-(--duration-slow) ${open ? "opacity-100 delay-[250ms]" : "opacity-0 pointer-events-none"}`,
              ].join(" ")}
              style={{ width: isDesktop ? openWidth : undefined }}
            >
              <div className="flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-7 md:flex-1 md:min-h-0">
              {/* Tarjeta: mobile arriba y de borde a borde, con la misma proporción 4:3 que en desktop */}
              <div className="order-1 md:order-2 w-full aspect-[4/3] bg-capture md:rounded-inner overflow-hidden md:shadow-capture">
                <img
                  loading="lazy"
                  decoding="async"
                  src={wanted.includes(i) ? project.image : undefined}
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
                  className="text-title-sm font-semibold leading-tight text-ink outline-none"
                >
                  {project.title}
                </h3>
                <p className="text-body leading-relaxed text-ink-body">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 w-full min-w-0 mt-4">
                  <span className="sr-only">Resultado: </span>
                  <span className="inline-flex items-center gap-2">
                    <Star className="w-[30px] h-[30px] shrink-0 text-brand-orange" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-stat leading-none font-semibold tracking-tight text-ink">
                      {project.result.figure}
                    </span>
                  </span>
                  <span className="flex-1 basis-[130px] min-w-0 border-l-[3px] border-brand-orange pl-2.5 text-caption font-normal leading-snug text-ink-muted">
                    {project.result.caption}
                  </span>
                </div>
              </div>
              </div>

              {/* Pie del panel: botón Ver caso */}
              <div className="flex items-center justify-start border-t border-divider px-[22px] pt-4 pb-6 md:px-0 md:pb-0">
                <CircleLink
                  to={project.slug}
                  tabIndex={open ? 0 : -1}
                  aria-label={`Ver caso de estudio: ${project.title}`}
                  data-ga-action="case_open"
                  data-ga-category="Projects"
                  data-ga-label={project.title}
                >
                  Ver caso
                </CircleLink>
              </div>
            </div>
          </Card>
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
      className="relative overflow-hidden py-16 md:py-24 bg-page"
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
        style={{ background: "linear-gradient(to bottom, var(--page), transparent)" }}
      />
      <Container size="narrow" layered>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <SectionTitle>
            Proyectos seleccionados
          </SectionTitle>
        </motion.div>

        <ProjectAccordion />
      </Container>
    </section>
  );
}
