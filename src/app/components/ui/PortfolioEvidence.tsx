/** Documentación del caso Portfolio Web. */
import { Block, DocTable, Grid, List, Note } from "./DocParts";
import { Card } from "../ds/Card";
import type { Doc } from "./Evidence";

export const PROBLEM_DOCS: Doc[] = [
  {
    name: "Análisis de portfolios", fact: "4 hallazgos sobre cómo se muestra el trabajo",
    title: "Casi todos muestran el final; pocos, el camino",
    lead: "Observé portfolios públicos de diseño UX/UI. No hice entrevistas ni encuestas.",
    body: (
      <Grid>
        <Block tag="Patrón" title="Resultados sin explicación"><p>La mayoría no cuenta cómo se tomaron las decisiones.</p></Block>
        <Block tag="Error frecuente" title="Proyectos sin caso de estudio"><p>Sin ese detalle, quien evalúa no puede ver el criterio.</p></Block>
        <Block tag="Oportunidad" title="Contar también lo difícil"><p>Mostrar desafíos y errores genera más confianza.</p></Block>
        <Block tag="Diferencial" title="Decisiones explícitas"><p>Cada proyecto dice qué problema había y por qué se resolvió así.</p></Block>
      </Grid>
    ),
  },
];

export const STRUCTURE_DOCS: Doc[] = [
  {
    name: "Mapa del sitio", fact: "Un inicio, 5 casos y el design system",
    title: "Dos niveles: lo que se ve rápido y lo que se lee",
    lead: "El inicio se recorre de una pasada. El detalle está en cada caso, a un clic.",
    body: (
      <Grid three>
        <Block tag="Primer nivel" title="Inicio"><List items={["Presentación", "Proyectos", "Proceso", "Sobre mí", "Recomendaciones", "Contacto"]} /></Block>
        <Block tag="Segundo nivel" title="Casos de estudio"><List items={["Milestone", "IUPI", "Portfolio Web", "Mas+ Bank", "Bookie"]} /></Block>
        <Block tag="Segundo nivel" title="Design system"><List items={["Fundamentos", "Componentes", "Patrones"]} /></Block>
      </Grid>
    ),
  },
];

export const SYSTEM_DOCS: Doc[] = [
  { name: "Design system", fact: "Página con colores, tipografía y componentes en uso", href: "/design-system" },
];

export const BUILD_DOCS: Doc[] = [
  {
    name: "Proceso con IA", fact: "5 pasos que se repiten en cada cambio",
    title: "La IA implementa; las decisiones son mías",
    lead: "El sitio empezó como una exportación de Figma Make y siguió directamente en código.",
    body: (
      <>
        <ol className="grid gap-3 lg:grid-cols-5">
          {([["Boceto", "La idea, a mano"], ["Especificación", "Qué tiene que pasar"], ["Claude Code", "La implementación"], ["Revisión", "En el navegador"], ["Iteración", "En su propia rama"]]).map(([t, d], i) => (
            <Card as="li" key={t} className="p-4"><p className="text-caption text-accent-text">{i + 1}</p><p className="text-body font-semibold text-ink">{t}</p><p className="text-caption text-ink-body">{d}</p></Card>
          ))}
        </ol>
        <Note>Cada cambio pasa por mi revisión antes de sumarse al sitio.</Note>
      </>
    ),
  },
  {
    name: "Tecnología", fact: "React, Tailwind y Vercel",
    title: "Con qué está hecho el sitio",
    lead: "Herramientas conocidas, para que el sitio sea fácil de mantener.",
    body: (
      <DocTable caption="Tecnología por función" head={["Función", "Herramientas"]} rows={[
        ["Interfaz", "React 18, TypeScript y Vite 6"],
        ["Estilos", "Tailwind CSS 4, con los tokens del design system"],
        ["Movimiento", "Motion, con opción de pausar las animaciones"],
        ["Publicación", "Vercel, con una vista previa por cambio"],
        ["IA", "Claude Code, Figma Make, Lovable y ChatGPT"],
      ]} />
    ),
  },
];

export const ITERATION_DOCS: Doc[] = [
  {
    name: "Revisión sin usuarios", fact: "3 métodos y 4 heurísticas",
    title: "Qué usé mientras no hay pruebas con personas",
    lead: "Ninguno las reemplaza. Sirven para llegar a ellas con los problemas más visibles resueltos.",
    body: (
      <>
        <Grid three>
          <Block title="Heurísticas de Nielsen"><p>Apliqué las diez y documenté las cuatro de mayor impacto.</p></Block>
          <Block title="Otros diseñadores"><p>Compartí el sitio por etapas para revisar jerarquía, lectura y relato.</p></Block>
          <Block title="Referentes"><p>Contrasté decisiones con principios de Don Norman, Dieter Rams y Jakob Nielsen.</p></Block>
        </Grid>
        <DocTable caption="Heurísticas de mayor impacto" head={["Heurística", "Cómo se aplica en el sitio"]} rows={[
          ["Visibilidad del estado", "El índice marca la sección y una línea muestra el avance"],
          ["Consistencia", "Un design system para el inicio y los casos"],
          ["Prevención de errores", "Rutas claras y «Volver al inicio» siempre visible"],
          ["Reconocer antes que recordar", "Nombres a la vista en toda la navegación"],
        ]} />
      </>
    ),
  },
];
