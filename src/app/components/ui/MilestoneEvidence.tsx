/** Documentación del caso Milestone: la investigación, los mapas y las pruebas detrás de cada conclusión. */
import type { ReactNode } from "react";
import { Card } from "../ds/Card";
import { Button } from "../ds/Button";
import { Table, Td, Th, Tr } from "../ds/Table";
import type { Doc } from "./Evidence";
import loInicio from "../../../imports/Inicio (B&N Lo-Fi).png";
import loRegistrar from "../../../imports/Registrar (B&N Lo-Fi).png";
import loActividad from "../../../imports/Actividad (B&N Lo-Fi).png";
import loDetalle from "../../../imports/Detalle (B&N Lo-Fi).png";
import loEstadisticas from "../../../imports/Estadísticas (B&N Lo-Fi).png";
import loMetas from "../../../imports/Metas (B&N Lo-Fi).png";
import loPresupuesto from "../../../imports/Presupuesto (B&N Lo-Fi).png";
import loPerfil from "../../../imports/Perfil (B&N Lo-Fi).png";
import hiAhorro from "../../../imports/Section - Ahorro.png";
import hiActivas from "../../../imports/Metas activas.png";
import hiDetalle from "../../../imports/Vista detalle meta activa.png";
import hiCrear from "../../../imports/Crear meta.png";
import hiEditar from "../../../imports/Editar meta.png";
import hiCreada from "../../../imports/Meta creada.png";
import hiLogradas from "../../../imports/Metas logradas.png";

const USER_FLOW = "https://www.figma.com/board/D4hs6h2DtHBRLpBLJx9HC2/Flujo-de-Usuario-v6-UX?node-id=0-1";
const PROTOTYPE = "https://www.figma.com/proto/tyqQYxiMCd4pXPxLjvSynJ/Milestone---Testing-Maze?page-id=0%3A1&node-id=26-74";

const SEV: Record<string, string> = {
  "Crítico": "border-error/55 bg-error-tint text-error",
  "Alto": "border-warning/55 bg-warning-tint text-warning",
  "Medio": "border-info/55 bg-info-tint text-info",
  "Bajo": "border-line-strong bg-tint text-ink-body",
};
const Severity = ({ level }: { level: string }) => (
  <span className={`inline-block rounded-full border px-2.5 py-0.5 text-caption font-semibold ${SEV[level]}`}>{level}</span>
);

/** En pantallas chicas cada fila se apila, con el nombre de la columna adelante de los números. */
const DocTable = ({ caption, head, numeric = [], strong = 0, rows }: {
  caption: string; head: string[]; numeric?: number[]; strong?: number; rows: ReactNode[][];
}) => (
  <Table caption={caption} className="max-sm:[&_table]:block max-sm:[&_table]:min-w-0 max-sm:[&_caption]:block max-sm:[&_tbody]:block">
    <thead className="max-sm:sr-only"><tr>{head.map((h, i) => <Th key={h} numeric={numeric.includes(i)}>{h}</Th>)}</tr></thead>
    <tbody>
      {rows.map((row, n) => (
        <Tr key={n} className="max-sm:block max-sm:border-t max-sm:border-divider max-sm:py-3">
          {row.map((cell, i) => (
            <Td key={i} first={i === strong} numeric={numeric.includes(i)} className="max-sm:block max-sm:border-0! max-sm:px-0! max-sm:py-1! max-sm:text-left!">
              {numeric.includes(i) && <span className="sm:hidden">{head[i]}: </span>}{cell}
            </Td>
          ))}
        </Tr>
      ))}
    </tbody>
  </Table>
);

const Grid = ({ children, three }: { children: ReactNode; three?: boolean }) => (
  <div className={`grid gap-4 sm:grid-cols-2 ${three ? "lg:grid-cols-3" : ""}`}>{children}</div>
);
const Block = ({ title, tag, children }: { title: string; tag?: string; children: ReactNode }) => (
  <Card className="p-5">
    {tag && <p className="eyebrow mb-2 text-accent-text">{tag}</p>}
    <h3 className="text-lead font-semibold leading-snug text-ink">{title}</h3>
    <div className="mt-2 space-y-2 text-body leading-normal text-ink-body">{children}</div>
  </Card>
);
const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>
);
const Note = ({ children }: { children: ReactNode }) => <p className="border-l-4 border-action pl-4 text-body text-ink-body">{children}</p>;
const Gallery = ({ items }: { items: Array<[string, string]> }) => (
  <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
    {items.map(([name, src]) => (
      <li key={name}>
        <p className="mb-2 text-caption font-semibold text-ink">{name}</p>
        <img src={src} alt={`Pantalla ${name}`} className="w-full rounded-card border border-divider bg-surface" />
      </li>
    ))}
  </ul>
);

/* ── El problema ── */
const PEOPLE: Array<[string, Array<[string, string]>]> = [
  ["Rossana", [
    ["Yo necesito tachar, necesito algo que yo pueda decir: esto ya está pagado.", "Cierre emocional"],
    ["Como no hay, lo más fácil para mí es escribirlo.", "Papel o digital"],
    ["No me gustaría ya tanto una charla que te motive, sino algo más educativo que me enseñe.", "Educación"],
    ["No sé cuánto gasto en desayuno, almuerzo, cena. Te mentiría.", "Visibilidad"],
  ]],
  ["María", [
    ["No quiero pasar a mano a otro producto los gastos, porque perdía tiempo.", "Carga manual"],
    ["Capaz te olvidás un día y ya se te arruina el traqueo.", "Constancia"],
    ["Capaz me estoy perdiendo algo… y no sé si son todas iguales.", "Exceso de oferta"],
  ]],
  ["Gabriel", [
    ["Educación financiera cero.", "Educación"],
    ["Me genera mucha desconfianza… veo esos gurúes y después no activo nada.", "Confianza"],
    ["Cuando estoy cómodo trato de no darle bola.", "Motivación"],
  ]],
];

export const PROBLEM_DOCS: Doc[] = [
  {
    name: "Entrevistas", fact: "3 personas, 10 citas clave",
    title: "Tres maneras de abandonar el mismo hábito",
    lead: "Cada cita lleva el tema que abrió. De ahí salió el mapa de dolores.",
    body: PEOPLE.map(([who, quotes]) => (
      <section key={who}>
        <h3 className="mb-3 text-lead font-semibold text-ink">{who}</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {quotes.map(([q, tag]) => (
            <Card as="li" key={q} className="p-5">
              <p className="eyebrow mb-2 text-accent-text">{tag}</p>
              <p className="text-body leading-normal text-ink">«{q}»</p>
            </Card>
          ))}
        </ul>
      </section>
    )),
  },
  {
    name: "Benchmark", fact: "Wallet y Spendee, 5 criterios",
    title: "Las dos resuelven el registro; ninguna, la constancia",
    lead: "Evalué cada app de 1 a 5 en cinco criterios de experiencia.",
    body: (
      <>
        <DocTable caption="Puntaje por criterio (1 a 5)" head={["Criterio", "Wallet", "Spendee", "Lectura"]} numeric={[1, 2]} rows={[
          ["Facilidad de aprendizaje", "3,5", "4,2", "Spendee comunica mejor la simplicidad inicial"],
          ["Eficiencia", "4,5", "3,8", "Wallet gana por su conexión con bancos"],
          ["Carga cognitiva", "2,8", "3,7", "Wallet se percibe más difícil de interpretar"],
          ["Retención del hábito", "3,0", "3,2", "Ninguna sostiene el hábito en el tiempo"],
          ["Confianza", "2,9", "2,7", "Ambas fallan en generar confianza sostenida"],
        ]} />
        <Note>La oportunidad no era otra app para anotar gastos, sino una que ayude a continuar.</Note>
      </>
    ),
  },
  {
    name: "Persona", fact: "Sol Vargas, síntesis del research",
    title: "Sol sabe usar la tecnología; lo que le cuesta es sostener",
    lead: "«Necesito tachar, necesito sentir que ese gasto ya está. Como no hay nada que me dé eso, vuelvo al papel.»",
    body: (
      <Grid>
        <Card className="space-y-4 p-5">
          {([["Digitalización", "Alta", "88%"], ["Confianza en apps nuevas", "Media", "52%"], ["Constancia de registro", "Baja", "24%"], ["Educación financiera", "Nula", "6%"]]).map(([t, v, w]) => (
            <div key={t}>
              <p className="flex justify-between text-body text-ink-body"><span>{t}</span><strong className="font-semibold text-ink">{v}</strong></p>
              <div aria-hidden="true" className="mt-1.5 h-2 rounded-full bg-tint"><div className="h-full rounded-full bg-action" style={{ width: w }} /></div>
            </div>
          ))}
        </Card>
        <Block title="Lo que necesita"><List items={["Alivio y control emocional", "Ahorro real cada semana", "Entender la inversión sin miedo", "No sumar otra app"]} /></Block>
      </Grid>
    ),
  },
  {
    name: "Mapa de dolores", fact: "6 dolores priorizados",
    title: "Tres dolores críticos marcaron el rumbo",
    lead: "Los ordené según cuánto aparecían en las tres entrevistas.",
    body: (
      <DocTable caption="Dolores y oportunidades" head={["Severidad", "Dolor", "Oportunidad"]} strong={1} rows={[
          [<Severity level="Crítico" />, "La carga manual rompe el hábito", "Registro rápido, sin configuración previa"],
          [<Severity level="Crítico" />, "El gasto no tiene un cierre emocional", "Respuesta visual al registrar y poder «tachar»"],
          [<Severity level="Crítico" />, "La educación financiera no se aplica", "Consejos breves dentro del flujo"],
          [<Severity level="Alto" />, "Desconfianza en lo automático", "Mostrar de dónde sale cada dato"],
          [<Severity level="Alto" />, "Saturación de oferta", "Una propuesta clara desde el onboarding"],
          [<Severity level="Medio" />, "Información repartida entre apps", "Integrarse sin exigir una configuración compleja"],
        ]} />
    ),
  },
];

/* ── Alcance ── */
export const SCOPE_DOCS: Doc[] = [
  {
    name: "Preguntas de diseño", fact: "2 How Might We",
    title: "Dos dolores críticos, convertidos en preguntas",
    lead: "Son las dos preguntas que guiaron la primera versión.",
    body: (
      <Grid>
        <Block tag="Carga manual" title="¿Cómo podríamos eliminar la necesidad de cargar gastos manualmente?"><p>Fue la causa principal de abandono en las tres entrevistas.</p></Block>
        <Block tag="Educación financiera" title="¿Cómo podríamos enseñar justo cuando la persona toma una decisión importante?"><p>Une aprendizaje y acción, en lugar de consejos genéricos que nadie aplica.</p></Block>
      </Grid>
    ),
  },
  {
    name: "Journey map", fact: "6 fases, de la frustración al hábito",
    title: "El recorrido ideal de Sol",
    lead: "Qué hace, qué siente y qué podía aportar el producto en cada momento.",
    body: (
      <ol className="space-y-3">
        {([
          ["Detectar la necesidad", "Frustración", "Ve movimientos sin contexto en la app del banco; intenta con Excel y lo posterga.", "Invitar a registrar después del cobro"],
          ["Buscar alternativas", "Saturación", "Compara apps, consulta a colegas y vuelve al papel.", "Prometer menos esfuerzo, no más funciones"],
          ["Encontrar la app", "Curiosidad cautelosa", "Se la recomienda alguien de confianza; lee que no pide datos del banco.", "Decir de entrada que no hay que conectar el banco"],
          ["Empezar a usarla", "Alivio inicial", "Registra su primer gasto en menos de un minuto.", "Registro rápido y un cierre visual al confirmar"],
          ["Resolver el problema", "Control y aprendizaje", "Registra seguido y recibe consejos en contexto.", "Perdonar uno o dos días sin castigar"],
          ["Reflexionar y compartir", "Variable, según el hábito", "Mira el resumen del mes y lo comparte sin datos sensibles.", "Un resumen que cuente una historia"],
        ]).map(([phase, emotion, action, chance], i) => (
          <Card as="li" key={phase} className="grid gap-3 p-5 sm:grid-cols-[1fr_1.4fr_1.4fr] sm:gap-6">
            <div><p className="text-body font-semibold text-ink">{i + 1}. {phase}</p><p className="text-caption text-accent-text">{emotion}</p></div>
            <p className="text-body leading-normal text-ink-body">{action}</p>
            <p className="text-body leading-normal text-ink"><span className="eyebrow mb-1 block text-ink-muted">Oportunidad</span>{chance}</p>
          </Card>
        ))}
      </ol>
    ),
  },
  {
    name: "Funciones priorizadas", fact: "25 evaluadas, 16 en la primera versión",
    title: "16 entraron, 3 esperan y 6 quedaron afuera",
    lead: "La primera versión se concentra en registrar y volver.",
    body: (
      <Grid three>
        <Block tag="En la primera versión" title="16 funciones"><List items={["Registro rápido", "Alta rápida con categoría sugerida", "Resumen por categorías", "Cierre emocional («tachar»)", "Meta de ahorro semanal", "Barra de progreso", "Guía en contexto", "Transparencia de registros", "Onboarding progresivo", "Estados vacíos amigables", "Historial con filtros", "Educación financiera en contexto", "Ajustes generales", "Perfil", "Gestión de categorías", "Tema claro y oscuro"]} /></Block>
        <Block tag="Segunda fase" title="3 funciones"><List items={["Simulador de ahorro", "Logros e insignias", "Exportar o eliminar datos"]} /></Block>
        <Block tag="Fuera de alcance" title="6 funciones"><List items={["Gastos recurrentes", "Recordatorios opcionales", "Conexión bancaria real", "Reportes históricos extensos", "Uso familiar o compartido", "Ingreso con redes o doble factor"]} /></Block>
      </Grid>
    ),
  },
];

/* ── Arquitectura ── */
export const ARCHITECTURE_DOCS: Doc[] = [
  {
    name: "Card sorting y mapa", fact: "5 grupos, 6 secciones iniciales",
    title: "El primer mapa salió de cómo agrupan las personas",
    lead: "Hice un card sorting abierto en Useberry. Sus cinco grupos se tradujeron en este primer mapa de seis secciones.",
    body: (
      <>
        <Grid three>
          <Block title="Inicio"><p>Resumen general por categoría.</p></Block>
          <Block title="Registros"><List items={["Registrar gasto o ingreso", "Sugerencias al anotar", "Mis registros"]} /></Block>
          <Block title="Ahorro"><List items={["Meta semanal", "Progreso", "Simulador"]} /></Block>
          <Block title="Aprender"><List items={["Tips y minilecciones", "Primeros pasos"]} /></Block>
          <Block title="Perfil"><List items={["Mi perfil", "Mis categorías", "Logros"]} /></Block>
          <Block title="Configuración"><List items={["Ajustes y avisos", "Modo claro u oscuro", "Ayuda"]} /></Block>
        </Grid>
        <Note>Editar un registro o filtrar el historial quedaron como acciones dentro de una pantalla: el card sorting agrupa conceptos, no siempre navegación.</Note>
      </>
    ),
  },
  {
    name: "Wireframes", fact: "8 pantallas en baja fidelidad",
    title: "Primero la estructura, después el color",
    lead: "Resolví jerarquía y recorrido en blanco y negro antes de definir la identidad.",
    body: <Gallery items={[["Inicio", loInicio], ["Registrar", loRegistrar], ["Actividad", loActividad], ["Detalle", loDetalle], ["Estadísticas", loEstadisticas], ["Metas", loMetas], ["Presupuesto", loPresupuesto], ["Perfil", loPerfil]]} />,
  },
  { name: "Flujo de usuario", fact: "Tablero en Figma", href: USER_FLOW },
];

/* ── Construcción ── */
export const BUILD_DOCS: Doc[] = [
  {
    name: "Sistema de componentes", fact: "61 variantes documentadas",
    title: "Un inventario para que nada se diseñe dos veces",
    lead: "Parte de Material Design 3 y usa los mismos colores y medidas que el código de la app.",
    body: (
      <DocTable caption="Inventario de componentes" head={["Familia", "Variantes", "Ejemplos"]} numeric={[1]} rows={[
          ["Botones", "10", "FilledButton, OutlinedButton, TextButton, IconButton"],
          ["Campos", "9", "HitoToggle, Amount Field, Category Picker, Date Picker"],
          ["Tarjetas", "11", "GoalCardShell (3 estados), TotalSavedCard, IconStatCard"],
          ["Ventanas y paneles", "6", "CategoryPickerSheet, TransactionDetailSheet, ConfirmDialog"],
          ["Avisos", "2", "AppToast (informativo), SnackBar (error)"],
          ["Navegación", "2", "HitoBottomNavBar, AppBar (Registrar)"],
          ["Listas", "3", "Goal / Budget item, Scheduled payment item"],
          ["Propios", "18", "ProgressRing, SkeletonBox, CardStrikeThrough"],
        ]} />
    ),
  },
  {
    name: "Flujo de Metas", fact: "7 pantallas en alta fidelidad",
    title: "El flujo que sentó las bases del resto",
    lead: "Es el que más componentes combina: de la sección Ahorro a una meta creada, editada y lograda.",
    body: <Gallery items={[["Ahorro", hiAhorro], ["Metas activas", hiActivas], ["Detalle", hiDetalle], ["Crear meta", hiCrear], ["Editar meta", hiEditar], ["Meta creada", hiCreada], ["Metas logradas", hiLogradas]]} />,
  },
  {
    name: "Proceso con IA", fact: "De la especificación al producto",
    title: "Primero la especificación, después el código",
    lead: "Elegí Flutter por su cercanía con Material Design 3 y Firebase por experiencia previa. El ingreso es sin contraseña, con un enlace por correo.",
    body: (
      <>
        <ol className="grid gap-3 sm:grid-cols-5">
          {([["Diseño", "Metas en Figma"], ["Especificación", "Cada pantalla, descrita"], ["Claude Code", "Flutter y Firebase"], ["Verificación propia", "flutter analyze y build web"], ["Testing", "Maze y 5 sesiones"]]).map(([t, d], i) => (
            <Card as="li" key={t} className="p-4"><p className="text-caption text-accent-text">{i + 1}</p><p className="text-body font-semibold text-ink">{t}</p><p className="text-caption text-ink-body">{d}</p></Card>
          ))}
        </ol>
        <Note>«Al explicarle la IA podía reutilizar mis propios componentes y armar el flujo faltante, eso agilizó bastante.» De mi diario de proceso.</Note>
      </>
    ),
  },
  {
    name: "Prototipo para testing", fact: "Del código a Figma",
    title: "El camino inverso: del código al diseño",
    lead: "Maze necesitaba un prototipo navegable del registro diario. Lo armé a partir de la app ya construida y lo llevé a Figma.",
    body: (
      <>
        <Grid>
          <Block tag="Qué falló" title="Los íconos se veían como palabras sueltas"><p>Pasó al subir a Maze el prototipo hecho en Figma Make. Dejaba de parecer una app real.</p></Block>
          <Block tag="Qué hice" title="Lo pasé a Figma Design y rehíce las interacciones"><p>Lo detecté antes de testear, así que esa falla no contaminó los resultados.</p></Block>
        </Grid>
        <Button href={PROTOTYPE} target="_blank" rel="noopener noreferrer">Abrir el prototipo en Figma<span className="sr-only"> (se abre en una pestaña nueva)</span></Button>
      </>
    ),
  },
];

/* ── Testing ── */
export const TESTING_DOCS: Doc[] = [
  {
    name: "Sesiones moderadas", fact: "5 personas, flujo de Metas",
    title: "Un error, una confusión y un festejo",
    lead: "Sesiones individuales con Agustina, Carina, Imanol, Hernán y Rodolfo sobre Metas, el flujo más complejo.",
    body: (
      <Grid three>
        <Block tag="Error crítico" title="Una meta lograda que no lo estaba"><p>«En realidad la meta la toma como que eran 20, cuando yo le puse 20.000. Y ahora al agregar 5.000 la toma como lograda la meta.» Hernán</p></Block>
        <Block tag="Confusión" title="Metas y presupuesto se mezclaban"><p>«Meta es llegar a los 20.000 y presupuesto lo que puedo gastar por mes.» Carina</p><p>Nunca había armado una meta de ahorro y entró por «Presupuesto».</p></Block>
        <Block tag="Momento genuino" title="Llegar al 100 % se vivió como un festejo"><p>«Es un poco como esa sensación cuando es tu cumpleaños.» Agustina</p><p>Fue una reacción espontánea al ver la animación de logro.</p></Block>
      </Grid>
    ),
  },
  {
    name: "Test en Maze", fact: "No moderado, registro diario",
    title: "Registrar se entiende sin ayuda",
    lead: "Un test sin moderación sobre el flujo que más se repite: anotar un gasto o un ingreso.",
    body: (
      <>
        <dl className="grid gap-4 sm:grid-cols-2">
          {([["88,9 %", "completó el registro"], ["11,1 %", "abandonó"], ["89,6 s", "de duración promedio, dentro de lo esperado"], ["6,0/7", "de facilidad percibida; nadie lo calificó como difícil"]]).map(([v, t]) => (
            <Card key={v} className="flex flex-col p-5"><dt className="order-2 text-body text-ink-body">{t}</dt><dd className="text-stat font-extrabold text-link">{v}</dd></Card>
          ))}
        </dl>
        <p className="text-body text-ink-body">El cambio entre ingreso y gasto resultó claro. La fricción vino de dos fallas del prototipo, que corregí mientras se recolectaban los datos.</p>
        <Note>La pregunta de facilidad se hizo con la escala invertida (1 = muy fácil, promedio 2,0). Convertí el valor a la escala SEQ estándar, donde 7 es muy fácil.</Note>
      </>
    ),
  },
  {
    name: "Hallazgos y correcciones", fact: "9 problemas, por severidad",
    title: "Cada hallazgo, con su severidad y su corrección",
    lead: "Verifiqué cada cambio con flutter analyze y flutter build web antes de publicarlo.",
    body: (
      <DocTable caption="Hallazgos del testing" head={["Severidad", "Hallazgo", "Corrección"]} strong={1} rows={[
          [<Severity level="Crítico" />, "Una meta de $20.000 se marcaba lograda con $5.000", "Nuevo cálculo del progreso"],
          [<Severity level="Crítico" />, "Faltaba la etiqueta viewport en la versión web", "El celular dejó de mostrar el marco de demostración"],
          [<Severity level="Alto" />, "El botón «+» respondía solo en la mitad de su círculo", "Área táctil ampliada"],
          [<Severity level="Alto" />, "Los formularios no mostraban errores de validación", "Mensaje visual en cada campo"],
          [<Severity level="Alto" />, "Los campos editables solo reaccionaban en el ícono", "Área de toque en toda la fila"],
          [<Severity level="Medio" />, "El teclado numérico no registraba el monto en Maze", "Resuelto durante el testing, al pasar a Figma Pro"],
          [<Severity level="Medio" />, "Interacción rota en la última pantalla del prototipo", "Corregida durante la recolección de datos"],
          [<Severity level="Medio" />, "La animación de logro no apareció en una sesión", "Error confirmado y corregido"],
          [<Severity level="Bajo" />, "Diferencias visuales entre pantallas", "Espacios y bordes alineados al sistema"],
        ]} />
    ),
  },
];
