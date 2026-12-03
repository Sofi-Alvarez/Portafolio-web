import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { starField } from "./Projects";

/* ══════════════════════════════════════════════════════════
   CÓMO ES TRABAJAR CONMIGO
   Recomendaciones de LinkedIn. De cada una se muestra un fragmento textual (los cortes se marcan con "…")
   y el texto completo queda a un clic en "Leer completo". Los textos son los publicados en LinkedIn.
══════════════════════════════════════════════════════════ */
const LINKEDIN_RECOMMENDATIONS_URL =
  "https://www.linkedin.com/in/sof%C3%ADa-%C3%A1lvarez-20/details/recommendations/?detailScreenTabIndex=0";

interface Recommendation {
  name: string;
  role: string;
  profile: string;
  date: string;
  /** Fragmento destacado, copiado palabra por palabra del texto completo. */
  excerpt: string;
  /** Texto completo; cada elemento es un párrafo. */
  full: string[];
}

/* Orden pensado para quien lee rápido: primero el liderazgo y el resultado, después el método y el trabajo con otras áreas */
const RECOMMENDATIONS: Recommendation[] = [
  {
    name: "Rossana Peñaloza",
    role: "UX/UI Designer · Customer Experience",
    profile: "https://www.linkedin.com/in/rossana-pe%C3%B1aloza-b62165248/",
    date: "1 de agosto de 2026",
    excerpt:
      "Como Lead Designer en nuestro proyecto Flowi, asumió el gran reto de liderar un equipo de 10 diseñadores. A pesar de los desafíos iniciales logró unificar la visión del equipo hasta el lanzamiento definitivo del proyecto.",
    full: [
      "Recomiendo ampliamente a Sofía.",
      "Como Lead Designer en nuestro proyecto Flowi, asumió el gran reto de liderar un equipo de 10 diseñadores. A pesar de los desafíos iniciales logró unificar la visión del equipo hasta el lanzamiento definitivo del proyecto.",
      "Sofía es una líder con la capacidad única de resolver problemas, con empatía y estrategia.",
    ],
  },
  {
    name: "Agustina Maurino",
    role: "Product Designer · UX Research",
    profile: "https://www.linkedin.com/in/agustina-maurino-1498391ab/",
    date: "30 de julio de 2026",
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
    date: "30 de julio de 2026",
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
    date: "18 de agosto de 2026",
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
    date: "16 de julio de 2026",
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
    date: "4 de agosto de 2026",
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
    date: "4 de septiembre de 2026",
    excerpt:
      "Destaco especialmente su capacidad para dar estructura, orientar al equipo y mantenernos motivados de principio a fin.",
    full: [
      "Tuve la oportunidad de trabajar con Sofía como UX Lead en un proyecto, y fue una gran experiencia. Destaco especialmente su capacidad para dar estructura, orientar al equipo y mantenernos motivados de principio a fin. Siempre estuvo dispuesta a ayudar, resolver dudas y compartir su experiencia. Sin duda, una excelente líder y compañera de trabajo.",
    ],
  },
];

const initials = (name: string) => {
  const parts = name.split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export function Recommendations() {
  const { isDark } = useTheme();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const rec = RECOMMENDATIONS[active];

  const pick = (i: number) => {
    setActive(i);
    setExpanded(false);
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
        <h2 id="recs-title" className="text-base font-medium text-[#025959] dark:text-[#4ECFCF]">
          Cómo es trabajar conmigo
        </h2>

        {/* Cita: el fragmento elegido, o el texto completo con "Leer completo" */}
        <div className="mt-6 min-h-[17rem] md:min-h-[19rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={`${active}-${expanded}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="m-0 max-w-4xl"
            >
              {expanded ? (
                <blockquote className="m-0 flex flex-col gap-4 text-lg md:text-xl leading-relaxed text-[#0A1313] dark:text-gray-100">
                  {rec.full.map((p) => (
                    <p key={p} className="m-0">{p}</p>
                  ))}
                </blockquote>
              ) : (
                <blockquote className={`m-0 text-3xl md:text-4xl ${rec.excerpt.length > 150 ? "lg:text-[2.6rem]" : "lg:text-5xl"} font-medium leading-[1.15] tracking-tight text-[#0A1313] dark:text-white text-balance`}>
                  “{rec.excerpt}”
                </blockquote>
              )}
              {/* Con el texto completo abierto no se repite quién lo dijo: ya está marcada la persona en las tarjetas de abajo */}
              {!expanded && (
              <figcaption className="mt-4 text-sm text-[#364646] dark:text-gray-300">
                <a
                  href={rec.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#025959] dark:text-[#4ECFCF] underline-offset-4 hover:underline"
                >
                  {rec.name}<span className="sr-only"> (abre su perfil de LinkedIn en una pestaña nueva)</span>
                </a>
                {" · "}{rec.role}
                <span className="block mt-0.5 opacity-80">Trabajó conmigo en el mismo equipo · {rec.date}</span>
              </figcaption>
              )}
            </motion.figure>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="mt-2 text-sm font-semibold text-[#0A1313] dark:text-white border-b border-[#025959] dark:border-[#4ECFCF] pb-0.5 hover:text-[#025959] dark:hover:text-[#4ECFCF] transition-colors"
        >
          {expanded ? "Ver solo el fragmento" : "Leer completo"}
        </button>

        {/* Quién la escribió: una persona por botón */}
        <ul className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 list-none p-0 m-0" aria-label="Recomendaciones de LinkedIn">
          {RECOMMENDATIONS.map((r, i) => {
            const on = i === active;
            return (
              <li key={r.name}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={on}
                  className={`w-full h-full text-left rounded-2xl border p-3 flex flex-col gap-2 transition-colors ${
                    on
                      ? "border-[#FF8300] bg-white/80 dark:bg-white/10"
                      : "border-[#025959]/20 dark:border-[#4ECFCF]/25 hover:border-[#025959] dark:hover:border-[#4ECFCF] bg-transparent"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full grid place-items-center text-sm font-bold bg-[#025959]/15 dark:bg-[#4ECFCF]/20 text-[#025959] dark:text-[#4ECFCF]"
                  >
                    {initials(r.name)}
                  </span>
                  <span className="text-sm font-semibold leading-tight text-[#0A1313] dark:text-white">{r.name}</span>
                  <span className="text-xs leading-snug text-[#364646] dark:text-gray-300">{r.role}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <a
          href={LINKEDIN_RECOMMENDATIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-[#0A1313] dark:text-white border-b border-[#025959] dark:border-[#4ECFCF] pb-0.5 hover:text-[#025959] dark:hover:text-[#4ECFCF] transition-colors"
        >
          Ver recomendaciones en LinkedIn <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      </div>
    </section>
  );
}
