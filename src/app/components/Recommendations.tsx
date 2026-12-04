import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { starField } from "./Projects";

/* ══════════════════════════════════════════════════════════
   CÓMO ES TRABAJAR CONMIGO
   Recomendaciones de LinkedIn. Si el texto es largo se muestra un fragmento textual (los cortes se marcan con "…")
   y el completo queda a un clic en "Leer completo"; si es corto se muestra entero. Los textos son los publicados en LinkedIn.
══════════════════════════════════════════════════════════ */
const LINKEDIN_RECOMMENDATIONS_URL =
  "https://www.linkedin.com/in/sof%C3%ADa-%C3%A1lvarez-20/details/recommendations/?detailScreenTabIndex=0";

interface Recommendation {
  name: string;
  role: string;
  profile: string;
  /** Fragmento destacado, copiado palabra por palabra del texto completo. */
  excerpt: string;
  /** Texto completo; cada elemento es un párrafo. */
  full: string[];
}

/* Orden: primero las que suman liderazgo y método; la de Rossana va al final */
const RECOMMENDATIONS: Recommendation[] = [
  {
    name: "Agustina Maurino",
    role: "Product Designer · UX Research",
    profile: "https://www.linkedin.com/in/agustina-maurino-1498391ab/",
    excerpt:
      "Es una persona sumamente inteligente, organizada y sólida con sus ideas, capaz de fundamentar cada decisión con datos y pruebas claras.",
    full: [
      "Tuve el placer de trabajar con Sofi en el proyecto de Flowi, donde lideró al equipo completo de manera excepcional. Es una persona sumamente inteligente, organizada y sólida con sus ideas, capaz de fundamentar cada decisión con datos y pruebas claras. Durante el tiempo que colaboramos aprendí muchísimo de ella. Además de su visión estratégica y capacidad de resolución, destaca por su empatía y habilidad para mantener al equipo motivado a dar su mejor versión. Sin duda, cualquier equipo se beneficiaría enormemente de contar con una líder como Sofi.",
    ],
  },
  {
    name: "Luisa García Carvajal",
    role: "Product Designer · UX Research & Product Thinking",
    profile: "https://www.linkedin.com/in/luisa-garcia-carvajal/",
    excerpt:
      "Sus habilidades de comunicación fueron cruciales para presentar los proyectos, manejar un nivel técnico pero siempre clara y concisa para poder involucrar tanto a diseñadores/técnicos como a inversores.",
    full: [
      "Sofía fue la Lead del Proyecto UX/UI que trabajamos de 0 a demo: Flowi. Una persona comprometida, ordenada, profesional. Cuando nos atorábamos en algo, ella siempre estaba dispuesta a resolver dudas y a orientarnos con su feedback, o a pedir necesidades a los stakeholders.",
      "Sus habilidades de comunicación fueron cruciales para presentar los proyectos, manejar un nivel técnico pero siempre clara y concisa para poder involucrar tanto a diseñadores/técnicos como a inversores.",
      "Sin duda su ética profesional traspasa al plano personal, lo cual hace que sea una gran adición a cualquier equipo, porque un lead comprometido significa el éxito de cualquier proyecto :)",
    ],
  },
  {
    name: "Katerine Elera Quevedo",
    role: "Service Designer · Design Research",
    profile: "https://www.linkedin.com/in/katerine-elera-design/",
    excerpt:
      "…tuvo una gran capacidad de comunicación y mediación con el equipo, stakeholders de negocio y desarrollo, facilitando la alineación entre distintas perspectivas.",
    full: [
      "Compartir equipo con Sofía en Flowi me permitió apreciar su manera de asumir el liderazgo del proyecto: con mucho compromiso y cercanía con el equipo. Destaco especialmente su seguimiento continuo y su iniciativa para buscar información, herramientas y alternativas cuando surgían dificultades. También valoro su organización y actitud resolutiva para encontrar respuestas y caminos posibles frente a lo desconocido.",
      "Además, tuvo una gran capacidad de comunicación y mediación con el equipo, stakeholders de negocio y desarrollo, facilitando la alineación entre distintas perspectivas. Creo que su experiencia como docente se refleja en su forma de acompañar, escuchar y explicar, cualidades que aportan mucho a cualquier equipo de diseño.",
    ],
  },
  {
    name: "Triana Devia",
    role: "Project Manager · Product Owner",
    profile: "https://www.linkedin.com/in/triana-devia/",
    excerpt:
      "Sofi logró identificar rápidamente los dolores del cliente diseñando un producto a medida, robusto y escalable.",
    full: [
      "Compartí con Sofía un proyecto muy desafiante y novedoso qué incluía tecnología Web3. Sofi logró identificar rápidamente los dolores del cliente diseñando un producto a medida, robusto y escalable.",
    ],
  },
  {
    name: "Belen Vitorino",
    role: "Product Designer · SaaS B2B · Design System",
    profile: "https://www.linkedin.com/in/belenvitorino/",
    excerpt:
      "…siempre demostró interés por seguir creciendo, lo que se reflejó en iniciativas como impulsar un workshop sobre arquitectura de información.",
    full: [
      "Tuve la oportunidad de participar en un proyecto con Sofi, donde destacó su capacidad de aprendizaje rápido y la perseverancia con la que enfrentó todos los desafíos que surgieron en el camino. Especialmente, resaltó su compromiso al asumir la responsabilidad de un rol desafiante como líder, manteniéndose firme y perseverando ante las dificultades en un contexto exigente. Además, siempre demostró interés por seguir creciendo, lo que se reflejó en iniciativas como impulsar un workshop sobre arquitectura de información.",
    ],
  },
  {
    name: "Karina López",
    role: "Diseñador UI UX",
    profile: "https://www.linkedin.com/in/karina-lopez-ui-ux/",
    excerpt:
      "Destaco especialmente su capacidad para dar estructura, orientar al equipo y mantenernos motivados de principio a fin.",
    full: [
      "Tuve la oportunidad de trabajar con Sofía como UX Lead en un proyecto, y fue una gran experiencia. Destaco especialmente su capacidad para dar estructura, orientar al equipo y mantenernos motivados de principio a fin. Siempre estuvo dispuesta a ayudar, resolver dudas y compartir su experiencia. Sin duda, una excelente líder y compañera de trabajo.",
    ],
  },
  {
    name: "Rossana Peñaloza",
    role: "UX/UI Designer · Customer Experience",
    profile: "https://www.linkedin.com/in/rossana-pe%C3%B1aloza-b62165248/",
    excerpt:
      "Como Lead Designer en nuestro proyecto Flowi, asumió el gran reto de liderar un equipo de 10 diseñadores. A pesar de los desafíos iniciales logró unificar la visión del equipo hasta el lanzamiento definitivo del proyecto.",
    full: [
      "Recomiendo ampliamente a Sofía.",
      "Como Lead Designer en nuestro proyecto Flowi, asumió el gran reto de liderar un equipo de 10 diseñadores. A pesar de los desafíos iniciales logró unificar la visión del equipo hasta el lanzamiento definitivo del proyecto.",
      "Sofía es una líder con la capacidad única de resolver problemas, con empatía y estrategia.",
    ],
  },
];

const initials = (name: string) => {
  const parts = name.split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/* Hasta esta cantidad de caracteres el texto completo se muestra entero, sin botón "Leer completo" */
const SHORT_FULL_TEXT = 300;
const isLong = (r: Recommendation) => r.full.join(" ").length > SHORT_FULL_TEXT;

/* Degradés de la paleta para las tarjetas (hasta que haya fotos) */
const CARD_GRADIENTS = [
  "linear-gradient(145deg,#025959,#3D8F86)",
  "linear-gradient(145deg,#B85200,#FF8300)",
  "linear-gradient(145deg,#4a3592,#8a6fe0)",
  "linear-gradient(145deg,#014040,#4ECFCF)",
  "linear-gradient(145deg,#6d4fc2,#FF8300)",
  "linear-gradient(145deg,#0f6d6d,#7fd8c8)",
  "linear-gradient(145deg,#8a3a00,#ffa04d)",
];

/* Posición de cada tarjeta en la pila: 0 al frente, 1 y 2 detrás inclinadas, el resto escondidas */
const STACK: Record<number, { transform: string; filter: string; zIndex: number }> = {
  0: { transform: "rotate(0deg) translate(0,0)", filter: "none", zIndex: 3 },
  1: { transform: "rotate(8deg) translate(6%,1%)", filter: "saturate(.8) brightness(.92)", zIndex: 2 },
  2: { transform: "rotate(-10deg) translate(-5%,3%)", filter: "saturate(.7) brightness(.82)", zIndex: 1 },
};
const STACK_HIDDEN = { transform: "rotate(0deg) scale(.86)", filter: "none", zIndex: 0 };

const ARROW_BTN =
  "w-11 h-11 rounded-full grid place-items-center p-0 text-[#0A1313] dark:text-white bg-[#025959]/10 hover:bg-[#025959]/20 dark:bg-white/12 dark:hover:bg-white/22 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]";

export function Recommendations() {
  const { isDark } = useTheme();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const N = RECOMMENDATIONS.length;
  const rec = RECOMMENDATIONS[active];
  const long = isLong(rec);
  const showFull = !long || expanded;

  const go = (i: number) => {
    setActive((i + N) % N);
    setExpanded(false);
  };

  const arrow = (dir: -1 | 1) => {
    const Icon = dir === -1 ? ArrowLeft : ArrowRight;
    return (
      <button
        type="button"
        onClick={() => go(active + dir)}
        aria-label={dir === -1 ? "Recomendación anterior" : "Recomendación siguiente"}
        className={`${ARROW_BTN} pointer-events-auto`}
      >
        <Icon className="w-[18px] h-[18px]" aria-hidden="true" strokeWidth={2.2} />
      </button>
    );
  };

  return (
    <section
      id="recommendations"
      aria-labelledby="recs-title"
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: isDark ? "#041010" : "#E8EFEF" }}
    >
      {/* Mismo cielo de estrellas fijas que Proyectos y "Cómo encaro un proyecto" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: starField(isDark ? "255, 255, 255" : "2, 89, 89"), opacity: isDark ? 0.7 : 0.5 }}
      />

      {/* Empalme con "Cómo encaro un proyecto": arranca con el mismo verde con el que termina esa sección y se funde */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[160px]"
        style={{
          background: `linear-gradient(to bottom, ${
            isDark ? "color-mix(in srgb, rgb(78 207 207) 24%, #041010)" : "color-mix(in srgb, rgb(2 89 89) 34%, #E8EFEF)"
          }, transparent)`,
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <h2 id="recs-title" className="text-center text-4xl lg:text-5xl font-bold text-[#0A1313] dark:text-white">
          Cómo es trabajar conmigo
        </h2>

        {/* Flechas a los costados (en celular pasan debajo del texto) */}
        <div className="relative mt-12 md:px-[58px]">
          <div className="hidden md:flex absolute inset-x-0 top-1/2 -translate-y-1/2 justify-between pointer-events-none">
            {arrow(-1)}
            {arrow(1)}
          </div>
        <div className="grid items-center gap-8 md:grid-cols-[5fr_6fr] md:gap-16">
          <div className="flex flex-col items-center">
          {/* Pila de tarjetas: la de adelante es quien habla; las otras asoman detrás */}
          <div aria-hidden="true" className="relative w-full max-w-[210px] md:max-w-[300px] aspect-square mx-auto">
            {RECOMMENDATIONS.map((r, i) => {
              const d = (i - active + N) % N;
              const pos = d < 3 ? STACK[d] : STACK_HIDDEN;
              return (
                <div
                  key={r.name}
                  className="absolute inset-[6%] rounded-[28px] grid place-items-center overflow-hidden text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] transition-[transform,opacity,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{ ...pos, opacity: d < 3 ? 1 : 0, background: CARD_GRADIENTS[i % CARD_GRADIENTS.length] }}
                >
                  <span className="text-[clamp(48px,7vw,76px)] font-extrabold tracking-tight opacity-90">{initials(r.name)}</span>
                  <span
                    className="pointer-events-none absolute inset-0"
                    style={{ background: "radial-gradient(120% 80% at 80% 0%, rgba(255,255,255,.22), transparent 55%)" }}
                  />
                </div>
              );
            })}
          </div>
          </div>

          <div className="min-w-0">
            {/* Aviso corto para lectores de pantalla; el texto se lee al seguir por la cita */}
            <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
              {`Recomendación ${active + 1} de ${N}: ${rec.name}`}
            </p>

            <div className="min-h-[15rem] md:min-h-[17rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={`${active}-${showFull}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="m-0"
                >
                  <figcaption>
                    <a
                      href={rec.profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-2xl md:text-3xl font-extrabold leading-tight text-[#0A1313] dark:text-white underline-offset-4 hover:underline"
                    >
                      {rec.name}<span className="sr-only"> (abre su perfil de LinkedIn en una pestaña nueva)</span>
                    </a>
                    <p className="m-0 mt-1 text-[15px] text-[#4D6060] dark:text-gray-400">{rec.role}</p>
                  </figcaption>
                  <blockquote className="m-0 mt-5 flex flex-col gap-3 text-lg md:text-xl leading-relaxed text-[#364646] dark:text-gray-200 text-pretty">
                    {showFull ? (
                      rec.full.map((p) => <p key={p} className="m-0">{p}</p>)
                    ) : (
                      <p className="m-0">“{rec.excerpt}”</p>
                    )}
                  </blockquote>
                </motion.figure>
              </AnimatePresence>

              {long && (
                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  aria-expanded={expanded}
                  className="mt-3 text-sm font-semibold text-[#0A1313] dark:text-white border-b border-[#025959] dark:border-[#4ECFCF] pb-0.5 hover:text-[#025959] dark:hover:text-[#4ECFCF] transition-colors"
                >
                  {expanded ? "Ver solo el fragmento" : "Leer completo"}
                </button>
              )}
            </div>

            {/* Mobile: flecha, 1 / 7 y flecha en la misma fila (en escritorio van los costados y los puntos) */}
            <div className="mt-6 flex items-center justify-center gap-3 md:hidden">
              {arrow(-1)}
              <span className="min-w-[3.5rem] text-center text-sm font-semibold tabular-nums text-[#4D6060] dark:text-gray-400" aria-hidden="true">
                {active + 1} / {N}
              </span>
              {arrow(1)}
            </div>
          </div>
        </div>
        </div>

        {/* Elegir una persona directo */}
        <ul className="mt-8 hidden md:flex justify-center gap-1 list-none p-0 m-0" aria-label="Elegir recomendación">
          {RECOMMENDATIONS.map((r, i) => {
            const on = i === active;
            return (
              <li key={r.name}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={on ? "true" : undefined}
                  className="w-6 h-6 grid place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF8300]"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                      on ? "w-6 bg-[#FF8300]" : "w-2.5 bg-[#025959]/25 dark:bg-white/25"
                    }`}
                  />
                  <span className="sr-only">{r.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-start">
          <a
            href={LINKEDIN_RECOMMENDATIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#0A1313] dark:text-white border-b border-[#025959] dark:border-[#4ECFCF] pb-0.5 hover:text-[#025959] dark:hover:text-[#4ECFCF] hover:border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8300] group"
          >
            Ver recomendaciones en LinkedIn
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
