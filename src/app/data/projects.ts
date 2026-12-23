/**
 * Datos de cada proyecto, en el orden de la home. Los usan la home (`Projects.tsx`) y la portada de cada caso
 * (`CaseHero`): etiquetas, título, descripción y resultado se cambian solo acá.
 */
export interface Project {
  slug: string;
  /* Nombre del producto: navegación entre proyectos */
  name: string;
  title: string;
  /* Título de la portada del caso: nombre del proyecto y qué es, para quien no lo conoce */
  heading: [name: string, about: string];
  /* Resultado destacado: la cifra o dato clave y su leyenda (juntas dicen el resultado completo) */
  result: { figure: string; caption: string };
  description: string;
  /* Métodos: las etiquetas que se ven en la home y en la portada del caso */
  tags: string[];
  /* Herramientas elegidas para cada proyecto. Por ahora no se muestran en la card (el nombre coincide con el de ToolGlyph). */
  tools: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "/case-study/milestone",
    name: "Milestone",
    title: "Finanzas personales",
    heading: ["Milestone", "aplicación mobile de finanzas personales"],
    result: { figure: "6,55/7", caption: "facilidad percibida en el flujo más complejo" },
    description:
      "Las apps asumen disciplina perfecta. Diseñé un Home que recibe a quien volvió con una invitación a ajustar su meta, sin números en rojo.",
    tags: ["Research", "Testing", "Spec-driven"],
    tools: ["Figma", "Claude Code", "Lovable"],
  },
  {
    slug: "/case-study/iupi",
    name: "IUPI",
    title: "Fintech inversión y cripto",
    heading: ["IUPI", "aplicación mobile fintech de inversión y cripto"],
    result: { figure: "2", caption: "ecosistemas integrados" },
    description:
      "Vi que las billeteras no ofrecían inversión. Diseñé el recorrido para quien no se define inversor: registro, onboarding, dashboard, capitales y cripto.",
    tags: ["Agile/Scrum", "Dashboard", "Handoff"],
    tools: ["Figma", "Illustrator", "Lápiz y Papel"],
  },
  {
    slug: "/case-study/portfolio",
    name: "Portfolio Web",
    title: "Sitio web personal",
    heading: ["Portfolio", "sitio web personal"],
    /* TODO: cifra ESTIMADA (~274 KB medidos en local vs ~430 KB del sitio anterior). Re-medir sobre el sitio publicado y quitar "estimado" (ver CLAUDE.md) */
    result: { figure: "-35%", caption: "de carga inicial vs. la versión anterior del sitio (estimado)" },
    description:
      "Diseñé el sitio y dirigí su implementación con Claude Code: las decisiones de diseño son mías y la IA implementa, con ramas y pull requests.",
    tags: ["Desarrollo asistido por IA", "Accesibilidad", "Responsive"],
    tools: ["Figma Make", "Claude Code", "Lovable"],
  },
  {
    slug: "/case-study/+bank",
    name: "Mas+ Bank",
    title: "Banca digital",
    heading: ["Mas+ Bank", "aplicación responsive de banca digital"],
    result: { figure: "5", caption: "flujos críticos en Mobile y Desktop" },
    description:
      "Diseñé acceso biométrico, transferencias simples y perfiles Individual y Empresa en un mismo dispositivo, con un Design System modular en Figma.",
    tags: ["Prototipado", "Responsive", "Arquitectura de información"],
    tools: ["Figma", "Illustrator", "Photoshop", "Lápiz y Papel"],
  },
  {
    slug: "/case-study/bookie",
    name: "Bookie",
    title: "App de lectura inmersiva",
    heading: ["Bookie", "aplicación mobile de lectura inmersiva"],
    result: { figure: "Top 2", caption: "equipos finalistas del hackathon" },
    description:
      "Traduje la visión del cliente en flujos concretos: realicé un benchmark y diseñé 4 flujos críticos, la marca y un UI Kit.",
    tags: ["Benchmark", "UI Kit", "Prototipado"],
    tools: ["Figma", "Photoshop", "DALL·E", "Midjourney"],
  },
];

/** Proyecto de una ruta de caso de estudio. */
export const projectIndex = (pathname: string) =>
  PROJECTS.findIndex(({ slug }) => slug === decodeURIComponent(pathname).replace(/\/$/, ""));
