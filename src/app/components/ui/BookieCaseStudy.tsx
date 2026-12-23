import { ExternalLink, Github } from "lucide-react";
import logo from "../../../imports/fig-bookie-logo.webp";
import libro from "../../../imports/bookie-libro.svg";
import localizacion from "../../../imports/bookie-localizacion.svg";
import sInfo from "../../../imports/fig-bookie-info.webp";
import sMapa from "../../../imports/fig-bookie-mapa.webp";
import sLectura from "../../../imports/fig-bookie-lectura.webp";
import sBiblio from "../../../imports/fig-bookie-biblioteca.webp";
import sEscribir from "../../../imports/fig-bookie-escritura.webp";
import certificado from "../../../imports/bookie-certificado.png";
import { Button } from "../ds/Button";
import { scrollBehavior } from "../../utils/motion";
import { ContributionSection } from "./CaseStudyParts";
import { CaseContact, CaseEnd, CaseHero, CaseShell, Decisions, Ficha, HeroShots, IdentityBoard, ProblemSection, Reflection, Results, Rows, Stage, Terms, Versus } from "./CaseKit";
import { Evidence } from "./Evidence";
import { ITERATION_DOCS, PROBLEM_DOCS, USERS_DOCS } from "./BookieEvidence";
import { WireFlow, type Step } from "./WireFlow";

/* Recorridos sobre las pantallas del prototipo. */
const EMPEZAR: Step[] = [
  { src: sBiblio, tap: [20, 14] },
  { src: sInfo, tap: [50, 92] },
  { src: sLectura },
];
const CAMINAR: Step[] = [
  { src: sLectura, tap: [89, 90] },
  { src: sMapa },
];

export function BookieCaseStudy() {
  return (
    <CaseShell title="Bookie" theme="case-bookie" sections={[
      ["resultados", "Resultados"], ["empatizar", "El problema"], ["decisiones", "Decisiones"], ["definir", "Usuarios"],
      ["idear", "Marca"], ["prueba", "Iteración"], ["reflexion", "Aprendizajes"],
    ]}>
      <CaseHero logo={logo} logoAlt="Logo de Bookie" eyebrow="Caso de estudio · Bookie"
        title="Bookie:" accent="lectura que se desbloquea caminando"
        description="Cada capítulo se abre al llegar al lugar donde ocurre la historia."
        tags={["UX/UI Designer", "Hackathon No Country", "2024"]}
        visual={<HeroShots shots={[
          { src: sMapa, alt: "Mapa con historias cercanas" },
          { src: sBiblio, alt: "Biblioteca con las historias en curso" },
        ]} />}>
        <Button href="https://www.figma.com/proto/hps5pgUhOIUXp7aydqOWMq/Bookie?node-id=145-3121" target="_blank" rel="noopener noreferrer">
          Ver prototipo
          <ExternalLink aria-hidden="true" className="size-(--size-icon)" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </Button>
        <Button variant="secondary" onClick={() => document.getElementById("decisiones")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}>Ver decisiones</Button>
        <Button variant="neutral" href="https://github.com/Sofi-Alvarez/Bookie" target="_blank" rel="noopener noreferrer"
          data-ga-action="code_click" data-ga-category="CTA" data-ga-label="Repo Bookie">
          <Github aria-hidden="true" className="size-(--size-icon)" />
          Repositorio
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </Button>
      </CaseHero>

      <Ficha tools={["Figma", "Illustrator", "Photoshop", "Lápiz y Papel", "Notion", "Jira", "DALL·E", "Midjourney"]} items={[
        ["Rol", "UX/UI Designer"],
        ["Duración", "5 semanas"],
        ["Equipo", "Multidisciplinario, con cliente"],
        ["Sector", "Lectura digital y geolocalización"],
      ]} />

      <Results title="Finalistas del hackathon"
        lead="El cliente sabía qué historia quería contar, pero no cómo debía suceder dentro de una app. Mi trabajo fue convertirla en un flujo."
        value="Top 2" text="entre los equipos que diseñaron Bookie"
        proof={{ src: certificado, alt: "Certificado de equipo finalista del hackathon Bookie, de No Country" }}
        stats={[
          { val: "4 flujos", unit: "navegables: registro, mapa de historias, lectura con GPS y escritura" },
          { val: "1 pantalla", unit: "une leer y caminar: la solución que más destacó el Product Owner" },
        ]} />

      <ProblemSection title="Ninguna app de lectura te pide salir a caminar"
        lead="Las tres plataformas que analicé tienen aciertos, pero comparten la misma dinámica: leer en quietud, lejos del lugar donde pasa la historia."
        quote="«Siempre encuentro apps con la misma estrategia de lecturas y la misma dinámica.»"
        by="Alejandra, 24 años. User persona del proyecto">
        <Rows head={["Lo que hacen bien", "Lo que falta"]} items={[
          ["Wattpad: comunicación directa y buena usabilidad", "Una guía clara para seguir los capítulos"],
          ["Galatea: audiolibros y texto ajustable", "Menos contenido por pantalla"],
          ["Sueñavela: un ingreso claro y atractivo", "Elementos más grandes en el inicio"],
        ]} />
        <Evidence docs={PROBLEM_DOCS} />
      </ProblemSection>

      <Decisions title="Cuatro decisiones para leer en movimiento" items={[
        { title: "Primero, dónde sucede", problem: "Antes de empezar un libro hay que saber si queda cerca.", decision: "La ficha muestra el mapa y los lugares de la historia.", shot: { src: sInfo, alt: "Ficha de La Mansión de los Susurros con mapa y capítulos" } },
        { title: "Explorar tiene su propia vista", problem: "Buscar un lugar y leer piden atención distinta.", decision: "Un mapa dedicado, con las historias cercanas.", shot: { src: sMapa, alt: "Mapa con pines de historias" } },
        { title: "El próximo destino, siempre visible", problem: "Al terminar un capítulo no se sabe hacia dónde ir.", decision: "El lector muestra la próxima ubicación y la distancia.", shot: { src: sLectura, alt: "Capítulo 1 con mapa y próxima ubicación a 200 m" } },
        { title: "Escribir también es elegir un lugar", problem: "Quien escribe define dónde se abre cada capítulo.", decision: "El texto y su ubicación se editan juntos.", shot: { src: sEscribir, alt: "Editor de capítulo con mapa y nombre de la ubicación" } },
      ]} />

      <Stage id="definir" stage="Usuarios" title="Tres maneras de recorrer una historia"
        lead="La misma app sirve para leer, escribir y viajar. Separé los recorridos para que ninguno se cruce con otro."
        visual={<WireFlow steps={EMPEZAR} label="Recorrido: biblioteca, ficha del libro y lectura" />}>
        <Terms items={[
          ["Quien lee", "Sale de la rutina: su caminata hace avanzar la historia."],
          ["Quien escribe", "Recorre los escenarios y decide qué pasa en cada uno."],
          ["Quien viaja", "Encuentra historias en cada ciudad que visita."],
        ]} />
        <Evidence docs={USERS_DOCS} />
      </Stage>

      <Stage id="idear" alt stage="Marca" title="Un logo que explica la app sin palabras"
        lead="Un libro que se abre, un pin que marca el lugar y una brújula que guía."
        visual={
          <div className="flex items-center justify-center gap-3 sm:gap-5 rounded-card bg-white p-4 text-title-sm font-semibold text-[#4B5563]">
            <img src={libro} alt="Un libro abierto" loading="lazy" className="w-16 sm:w-20" />
            <span aria-hidden="true">+</span>
            <img src={localizacion} alt="un pin con una brújula" loading="lazy" className="w-10 sm:w-12" />
            <span aria-hidden="true">=</span>
            <img src={logo} alt="el logo de Bookie" loading="lazy" className="w-24 sm:w-32" />
          </div>
        }>
        <IdentityBoard type="Roboto en los títulos y Recursive en la lectura" colors={[
          { hex: "#006078", name: "Azul petróleo", role: "La calma de leer" },
          { hex: "#906E2A", name: "Marrón", role: "La tierra que se recorre" },
        ]} />
      </Stage>

      <Stage id="prueba" stage="Iteración" title="Lo más difícil: pasar de leer a caminar"
        lead="Fue la pantalla que más rehíce, con las devoluciones semanales del Product Owner y las heurísticas de Nielsen. No hubo pruebas con usuarios."
        visual={<WireFlow steps={CAMINAR} label="Recorrido: de la lectura de un capítulo al mapa hacia el próximo lugar" />}>
        <Versus no={["Lo que evité", "Leer y explorar en una sola vista", "Dos tareas compitiendo por la atención."]}
          yes={["Lo que diseñé", "Una transición entre las dos", "Muestra cuánto avanzaste, cuál es el próximo lugar y a qué distancia está. Se puede volver al mapa sin perder el progreso."]} />
        <Evidence docs={ITERATION_DOCS} />
      </Stage>

      <Reflection alt title="Lo que me llevo" cards={[
        ["La historia lleva, la app acompaña", "Si la interfaz se nota, interrumpe."],
        ["Primero el flujo", "Cuando el cliente sabe qué quiere y no cómo, el flujo vale más que la pantalla."],
        ["Falta salir a la calle", "Probarlo con lectores reales, caminando."],
      ]} />

      <ContributionSection items={[
        { term: "Investigación", desc: "Benchmark de plataformas de lectura digital, definición del público objetivo y user persona." },
        { term: "Arquitectura y flujos", desc: "Mapa de información y 4 flujos, entre ellos la lectura con desbloqueo por GPS." },
        { term: "Identidad de marca", desc: "Logo y sistema visual que cuentan el producto: lectura y ubicación." },
        { term: "UI kit y alta fidelidad", desc: "Componentes y pantallas del prototipo navegable en Figma." },
        { term: "Validación", desc: "Iteraciones con heurísticas de Nielsen y sprint reviews, sin usuarios reales." },
      ]} />
      <CaseContact name="Bookie" />
      <CaseEnd />
    </CaseShell>
  );
}
