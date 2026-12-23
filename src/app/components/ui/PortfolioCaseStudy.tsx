import { ExternalLink } from "lucide-react";
import mHome from "../../../imports/pf-home.webp";
import mProyectos from "../../../imports/pf-proyectos.webp";
import mCaso from "../../../imports/pf-caso.webp";
import mDark from "../../../imports/pf-dark.webp";
import mA11y from "../../../imports/pf-a11y.webp";
import mAntes from "../../../imports/pf-antes.webp";
import mDespues from "../../../imports/pf-despues.webp";
import dClaro from "../../../imports/pf-desk.webp";
import dOscuro from "../../../imports/pf-desk-dark.webp";
import dCaso from "../../../imports/pf-desk-caso.webp";
import { Button } from "../ds/Button";
import { scrollBehavior } from "../../utils/motion";
import { ContributionSection, Shot } from "./CaseStudyParts";
import { CaseContact, CaseEnd, CaseHero, CaseShell, Decisions, Ficha, HeroShots, IdentityBoard, Pair, ProblemSection, Reflection, Results, Rows, Stage, Terms, Versus } from "./CaseKit";
import { Evidence } from "./Evidence";
import { BUILD_DOCS, ITERATION_DOCS, PROBLEM_DOCS, STRUCTURE_DOCS, SYSTEM_DOCS } from "./PortfolioEvidence";
import { WireFlow, type Step } from "./WireFlow";

/* Recorridos sobre capturas del propio sitio. */
const ESTRUCTURA: Step[] = [
  { src: mHome, tap: [70, 75] },
  { src: mProyectos, tap: [15, 94] },
  { src: mCaso },
];
const TEMAS: Step[] = [
  { src: mHome, tap: [83, 4] },
  { src: mDark, tap: [83, 4] },
];

export function PortfolioCaseStudy() {
  return (
    <CaseShell title="Portfolio Web" theme="case-portfolio" sections={[
      ["resultados", "Resultados"], ["empatizar", "El problema"], ["decisiones", "Decisiones"], ["definir", "Estructura"],
      ["idear", "Sistema visual"], ["prototipar", "Construcción"], ["prueba", "Iteración"], ["reflexion", "Aprendizajes"],
    ]}>
      <CaseHero eyebrow="Caso de estudio · Portfolio Web"
        title="Portfolio Web:" accent="el sitio que estás viendo"
        description="Lo diseñé y lo construí con Claude Code. Las decisiones son mías; la IA implementa."
        tags={["Proyecto personal", "Desarrollo asistido por IA", "2025"]}
        visual={<HeroShots shots={[
          { src: mHome, alt: "Inicio del portfolio en el celular" },
          { src: mProyectos, alt: "Proyectos seleccionados en el celular" },
        ]} />}>
        <Button href="https://github.com/Sofi-Alvarez/Portafolio-web" target="_blank" rel="noopener noreferrer">
          Ver el código
          <ExternalLink aria-hidden="true" className="size-(--size-icon)" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </Button>
        <Button variant="secondary" onClick={() => document.getElementById("decisiones")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}>Ver decisiones</Button>
      </CaseHero>

      <Ficha tools={["Figma Make", "Lápiz y Papel", "Claude Code", "Lovable", "ChatGPT"]} items={[
        ["Rol", "Product Designer & Design Engineer"],
        ["Formato", "Proyecto individual"],
        ["Stack", "React · TypeScript · Tailwind"],
        ["Publicado en", "Vercel"],
      ]} />

      <Results title="De la idea a un sitio publicado, sin pasar por un prototipo"
        lead="Diseño y desarrollo avanzaron en paralelo, directamente en el navegador."
        value="2 semanas" text="para diseñar, construir y publicar la primera versión"
        stats={[
          { val: "5 casos", unit: "sobre un mismo sistema, en modo claro y oscuro" },
          // TODO: cifra ESTIMADA (medida en local). Re-medir sobre el sitio publicado, quitar "estimada" y actualizar junto con Projects.tsx (ver CLAUDE.md)
          { val: "275 KB", unit: "de carga inicial estimada, 35 % menos que antes" },
        ]} />

      <ProblemSection title="Quien revisa un portfolio decide en segundos"
        lead="Analicé portfolios del sector: la mayoría muestra pantallas terminadas y no cuenta cómo se llegó a ellas."
        quote="Mostrar solo el resultado no demuestra criterio.">
        <Rows head={["Quién llega", "Qué necesita encontrar"]} items={[
          ["Alguien que recluta", "Proceso y criterio, a simple vista"],
          ["Alguien que busca contratar", "Problemas reales resueltos"],
          ["Alguien que diseña", "El porqué de cada decisión"],
        ]} />
        <Evidence docs={PROBLEM_DOCS} />
      </ProblemSection>

      <Decisions title="Cuatro decisiones para que se entienda rápido" items={[
        { title: "Cada proyecto se presenta con un dato", problem: "Una galería de pantallas no dice qué se logró.", decision: "Tarjetas con contexto, rol y un resultado destacado.", shot: { src: mProyectos, alt: "Tarjeta de proyecto con etiquetas, descripción y dato destacado" } },
        { title: "Siempre sabés dónde estás", problem: "En un caso largo es fácil perderse.", decision: "Volver al inicio fijo arriba y un índice al costado.", shot: { src: dCaso, alt: "Un caso de estudio en computadora, con «Volver al inicio» arriba", wide: true } },
        { title: "El modo oscuro se diseñó aparte", problem: "Invertir colores rompe el contraste y la marca.", decision: "Un teal más claro y fondos propios.", shot: { src: dOscuro, alt: "Inicio del portfolio en modo oscuro", wide: true } },
        { title: "La lectura se adapta a cada persona", problem: "No todas las personas leen la pantalla igual.", decision: "Un panel para ajustar texto, contraste y movimiento.", shot: { src: mA11y, alt: "Panel de accesibilidad abierto en el celular" } },
      ]} />

      <Stage id="definir" stage="Estructura" title="Tres preguntas ordenan todo el sitio"
        lead="Son las que se hace cualquiera al entrar. Cada una tiene su lugar y lleva a la siguiente."
        visual={<WireFlow steps={ESTRUCTURA} label="Recorrido: del inicio a los proyectos y de un proyecto a su caso de estudio" />}>
        <Terms items={[
          ["¿Quién sos?", "La presentación, en la primera pantalla."],
          ["¿Qué hacés?", "Los proyectos, con su contexto."],
          ["¿Cómo pensás?", "Los casos, contados por decisiones."],
        ]} />
        <Evidence docs={STRUCTURE_DOCS} />
      </Stage>

      <Stage id="idear" alt stage="Sistema visual" title="Una base común y un color por proyecto"
        lead="Tipografía, componentes y espacios son los mismos en todo el sitio. Cada caso suma el color de su producto."
        visual={<WireFlow steps={TEMAS} label="El inicio del portfolio cambiando de modo claro a oscuro" />}>
        <IdentityBoard type="Inter en todo el sitio" colors={[
          { hex: "#025959", name: "Teal", role: "Marca y acciones" },
          { hex: "#FF8300", name: "Naranja", role: "Acentos", dark: true },
          { hex: "#4ECFCF", name: "Teal claro", role: "Marca en modo oscuro", dark: true },
        ]} />
        <Evidence docs={SYSTEM_DOCS} />
      </Stage>

      <Stage id="prototipar" stage="Construcción" title="El prototipo es el producto"
        lead="Boceto, especificación, Claude Code y revisión en el navegador. Cada cambio, en su propia rama."
        visual={<Shot src={dClaro} alt="El portfolio en computadora" className="w-full" />}>
        <Versus no={["Primera versión", "Un solo archivo de 33 MB", "Simple de publicar, pero lento para abrir."]}
          yes={["Versión actual", "Un sitio en partes", "Cada caso se carga al entrar y las imágenes, al llegar a ellas. Un portfolio que tarda en abrir ya empezó mal."]} />
        <Evidence docs={BUILD_DOCS} />
      </Stage>

      <Stage id="prueba" alt stage="Iteración" title="Volví a leer mis casos como quien los recibe"
        lead="Sin pruebas con usuarios, me apoyé en heurísticas, devoluciones de otros diseñadores y mi propia relectura."
        visual={<Pair items={[
          { when: "Antes", src: mAntes, alt: "Versión anterior del caso Milestone: el problema contado en párrafos largos" },
          { when: "Después", src: mDespues, alt: "Versión actual: una conclusión, tres líneas y las entrevistas en pares" },
        ]} />}>
        <Rows head={["Lo que no funcionaba", "Lo que cambié"]} items={[
          ["Párrafos largos para explicar cada etapa", "Un título que concluye y dos líneas"],
          ["El mismo dato en varias secciones", "Cada dato una sola vez"],
          ["Todos los casos se veían iguales", "La paleta de cada producto, en claro y oscuro"],
        ]} />
        <Evidence docs={ITERATION_DOCS} />
      </Stage>

      <Reflection title="Lo que me llevo" cards={[
        ["La IA acelera, no decide", "Hay que saber por qué algo funciona para poder pedirlo."],
        ["Editar también es diseñar", "Sacar información fue más difícil que sumarla."],
        ["Si no hay datos, se dice", "Prefiero una limitación clara a una métrica inventada."],
      ]} roadmap={["Pruebas con usuarios", "Medir qué casos se leen", "Sección de notas de diseño"]} />

      <ContributionSection background="bg-alt" items={[
        { term: "Investigación", desc: "Análisis de cómo otros portfolios muestran (o no) su proceso, y de quién los revisa." },
        { term: "Arquitectura", desc: "Estructura del sitio: identidad, showcase de proyectos y casos de estudio con proceso real." },
        { term: "Design system", desc: "Tokens, componentes y reglas compartidos por el home y los cinco casos, con modo claro y oscuro." },
        { term: "Construcción", desc: "Desarrollo asistido por IA con Claude Code sobre React, TypeScript y Tailwind, publicado en Vercel." },
        { term: "Validación", desc: "Evaluación con heurísticas de Nielsen y feedback de otros diseñadores, sin usuarios reales." },
      ]} />
      <CaseContact name="Portfolio Web" />
      <CaseEnd />
    </CaseShell>
  );
}
