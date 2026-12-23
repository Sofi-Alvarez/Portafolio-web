/** Caso de estudio de Milestone. Estructura y piezas compartidas en CaseKit. */
import { ExternalLink } from "lucide-react";
import shotActivas from "../../../imports/Metas activas.png";
import shotDetalle from "../../../imports/Vista detalle meta activa.png";
import shotCreada from "../../../imports/Meta creada.png";
import milestoneLogo from "../../../imports/milestone-logo.webp";
import shotHome from "../../../imports/milestone-home.webp";
import shotRegistrar from "../../../imports/milestone-registrar.webp";
import { Button } from "../ds/Button";
import { scrollBehavior } from "../../utils/motion";
import { ContributionSection } from "./CaseStudyParts";
import { CaseContact, CaseEnd, CaseHero, CaseShell, Decisions, Ficha, HeroShots, IdentityBoard, ProblemSection, Quote, Reflection, Results, Rows, Stage, Terms, Versus } from "./CaseKit";
import { Evidence } from "./Evidence";
import { ARCHITECTURE_DOCS, BUILD_DOCS, PROBLEM_DOCS, SCOPE_DOCS, TESTING_DOCS } from "./MilestoneEvidence";
import { ArchitectureVisual, BuildVisual, GoalBugVisual, ScopeVisual } from "./MilestoneVisuals";

const MILESTONE_APP_URL = "https://milestone-cc9af.web.app/";

export function MilestoneCaseStudy() {
  return (
    <CaseShell title="Milestone" theme="case-milestone" sections={[
      ["resultados", "Resultados"], ["empatizar", "El problema"], ["decisiones", "Decisiones"], ["definir", "Alcance"],
      ["idear", "Arquitectura"], ["identidad", "Identidad"], ["prototipar", "Construcción"], ["prueba", "Testing"], ["reflexion", "Aprendizajes"],
    ]}>
      <CaseHero logo={milestoneLogo} logoAlt="Logo de Milestone" eyebrow="Caso de estudio · Milestone"
        title="Milestone:" accent="registro financiero sin culpa"
        description="Una app de finanzas personales pensada para dar tranquilidad, no para exigir control."
        tags={["Proyecto individual", "Spec-driven development", "App en producción"]}
        visual={<HeroShots shots={[
          { src: shotHome, alt: "Home de Milestone: «Retomá tu hábito», con un botón para definir una meta" },
          { src: shotRegistrar, alt: "Registrar un ingreso o un gasto" },
        ]} />}>
        <Button href={MILESTONE_APP_URL} target="_blank" rel="noopener noreferrer">
          Ir a Milestone
          <ExternalLink aria-hidden="true" className="size-(--size-icon)" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </Button>
        <Button variant="secondary" onClick={() => document.getElementById("decisiones")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}>Ver decisiones</Button>
      </CaseHero>

      <Ficha tools={["Figma", "Flutter", "Firebase", "Claude Code", "Stitch", "Figma Make", "Lovable", "Maze", "Lápiz y Papel"]} items={[
        ["Rol", "Product Designer & Design Engineer"],
        ["Duración", "10 días"],
        ["Sector", "Finanzas personales (no maneja dinero real)"],
        ["Stack", "Flutter · Firebase"],
      ]} />

      <Results title="El flujo más complejo se pudo usar casi sin ayuda"
        lead="Lo probé en 5 sesiones moderadas y en un test no moderado en Maze."
        value="6,55/7" text="de facilidad percibida en Metas, el flujo de ahorro (escala SEQ, 7 = muy fácil)"
        stats={[
          { val: "88,9 %", unit: "registró su día sin ayuda" },
          { val: "17/20", unit: "tareas resueltas sin ayuda o con ayuda mínima" },
          { val: "9", unit: "problemas detectados y corregidos" },
        ]} />

      <ProblemSection title="No faltaban herramientas: sostener el registro pesaba"
        lead="En tres entrevistas apareció el mismo ciclo: se vuelve a registrar al sentirse perdido con la plata y se abandona al recuperar la calma."
        quote="Milestone está pensada para quien vuelve, sin culpa.">
        <Rows head={["Lo que escuché", "Lo que entendí"]} items={[
          ["«Capaz te olvidás un día y ya se te arruina el traqueo.» María", "Un solo olvido alcanza para abandonar"],
          ["«Necesito algo que yo pueda decir: esto ya está pagado.» Rossana", "Registrar no tiene un cierre"],
          ["«Cuando estoy cómodo trato de no darle bola.» Gabriel", "El hábito se corta cuando llega el alivio"],
        ]} />
        <Evidence stage="El problema" docs={PROBLEM_DOCS} />
      </ProblemSection>

      <Decisions title="Cuatro decisiones para que volver no cueste" items={[
        { title: "El Home invita a retomar, no reclama", problem: "Quien vuelve se encuentra con saldos en rojo, rachas rotas o silencio.", decision: "«Retomá tu hábito» y un botón para definir una meta, sin números en rojo.", shot: { src: shotHome, alt: "Home sin meta activa: «Retomá tu hábito» y el botón Definir meta" } },
        { title: "Cada meta nueva se celebra", problem: "Anotar un gasto o un ahorro no se sentía como un avance.", decision: "Una confirmación que reconoce el paso y propone el siguiente.", shot: { src: shotCreada, alt: "Meta creada: «Hoy empezaste algo importante», con un tip de ahorro" } },
        { title: "Un atraso se muestra como algo que se puede resolver", problem: "Ver que se está en falta empuja a abandonar.", decision: "La meta atrasada dice cuánto hace falta por mes para llegar.", shot: { src: shotActivas, alt: "Metas activas: en tiempo, atrasada con el monto mensual requerido, y adelantada" } },
        { title: "La ayuda aparece donde se la necesita", problem: "Un consejo fuera de contexto no se aplica.", decision: "Tips cortos dentro de cada flujo, junto a la acción.", shot: { src: shotDetalle, alt: "Detalle de una meta con un tip de ahorro junto al botón de añadir" } },
      ]} />

      <Stage id="definir" stage="Alcance" title="Una app para registrar, no una billetera"
        lead="Comparé Wallet y Spendee: ninguna ayuda a sostener el hábito. Ahí puse el foco de la primera versión."
        visual={<ScopeVisual />}>
        <Terms items={[
          ["Entró", "Registro rápido, metas de ahorro, historial y tips."],
          ["Quedó para después", "Simulador de ahorro, logros y exportar datos."],
          ["Quedó afuera", "Conectar cuentas bancarias y compartir con otras personas."],
        ]} />
        <Evidence stage="Alcance" docs={SCOPE_DOCS} />
      </Stage>

      <Stage id="idear" alt stage="Arquitectura" title="De un card sorting a cinco secciones"
        lead="El primer mapa tenía seis. Al bajarlo a wireframes quedaron Home, Ahorro, Registrar, Historial y Perfil."
        visual={<ArchitectureVisual />}>
        <Versus no={["Descartado", "Una sección «Aprender»", "Estaba en el primer mapa, pero separaba el consejo del momento en que hace falta."]}
          yes={["Elegido", "Aprender mientras se usa", "Las entrevistas pedían entender en el momento. La sección se disolvió dentro de los otros flujos."]} />
        <Evidence stage="Arquitectura" docs={ARCHITECTURE_DOCS} />
      </Stage>

      <Stage id="identidad" stage="Identidad" title="Que se sienta un acompañante, no un banco"
        lead="Alejé el color y el tono de la estética financiera. Los componentes parten de Material Design 3, con ajustes propios."
        visual={<img src={milestoneLogo} alt="Logo de Milestone" loading="lazy" className="mx-auto size-44" />}>
        <IdentityBoard type="Manrope" colors={[
          { hex: "#4A4E78", name: "Azul", role: "Marca y acciones" },
          { hex: "#B08B5A", name: "Arena", role: "Acentos", dark: true },
          { hex: "#7C9885", name: "Salvia", role: "Ingresos, metas y logros", dark: true },
        ]} />
      </Stage>

      <Stage id="prototipar" alt stage="Construcción" title="Las decisiones fueron mías; la IA implementó"
        lead="Diseñé primero un flujo completo, Metas, para sentar las bases del sistema. El resto se apoyó en él."
        visual={<BuildVisual />}>
        <Terms items={[
          ["Especifiqué", "Cada pantalla de Figma se tradujo en instrucciones sin ambigüedad."],
          ["Dirigí", "Claude Code construyó la app a partir de esas instrucciones."],
          ["Verifiqué", "Probé cada cambio antes de publicarlo."],
        ]} />
        <Evidence stage="Construcción" docs={BUILD_DOCS} />
      </Stage>

      <Stage id="prueba" stage="Testing" title="Probar destapó una meta «lograda» sin estarlo"
        lead="Hernán creó una meta de $20.000, agregó $5.000 y la app la dio por cumplida. Era el error que más podía romper la confianza: corregí el cálculo y lo publiqué."
        visual={<GoalBugVisual />}>
        <Rows head={["Qué más encontré", "Qué cambié"]} items={[
          ["Los formularios no avisaban los errores", "Un mensaje en cada campo"],
          ["El botón «+» respondía solo en una mitad", "Toda su superficie se puede tocar"],
          ["Para editar había que acertarle al ícono", "Alcanza con tocar la fila"],
          ["En el celular, la web mostraba un marco de demostración", "Se adapta a la pantalla real"],
        ]} />
        <Evidence stage="Testing" docs={TESTING_DOCS} />
        <Quote by="Agustina, al completar su meta en una sesión">«Es como ese festejo por algo propio.»</Quote>
      </Stage>

      <Reflection alt title="Lo que me llevo"
        lead="Lo más valioso no fue diseñar la pantalla que se ve bien, sino sostener la investigación, el testing y la revisión hasta que apareciera el problema que en verdad importaba."
        cards={[
          ["El problema era emocional", "Arranqué creyendo que las apps eran complejas o frías. Las entrevistas mostraron que el hábito se corta cuando llega la calma, y por eso el Home recibe a quien vuelve."],
          ["La evidencia también sirve para sacar", "«Aprender» venía del card sorting, pero chocó con las entrevistas al llegar a los wireframes. La convertí en tips dentro de cada flujo."],
          ["Testear antes de lanzar cuida la confianza", "El error de la meta le habría dado la razón a la desconfianza que encontré al investigar. Apareció porque cinco personas usaron el producto."],
        ]} roadmap={["Respuesta visual al sumar a una meta", "Historial de metas cumplidas", "Aclarar en el onboarding que la app no maneja plata", "Simulador de ahorro y logros (segunda fase)"]} />

      <ContributionSection items={[
        { term: "Investigación", desc: "Hice tres entrevistas, comparé Wallet y Spendee en cinco criterios y armé la persona y el mapa de dolores. De ahí salió el patrón de abandono y retorno del hábito." },
        { term: "Arquitectura", desc: "Hice un card sorting abierto en Useberry, prioricé 25 funciones y llevé el mapa a ocho wireframes en baja fidelidad." },
        { term: "Producto", desc: "Rediseñé el Home para recibir a quien vuelve: invita a ajustar la meta sin borrar el progreso ni mostrar números en rojo." },
        { term: "Sistema de diseño", desc: "Definí la identidad y documenté 61 variantes de componentes sobre Material Design 3, en Figma." },
        { term: "Construcción", desc: "Traduje cada pantalla a una especificación y dirigí a Claude Code para construir la app en Flutter y Firebase." },
        { term: "Validación", desc: "Hice cinco sesiones moderadas sobre Metas y un test no moderado en Maze sobre el registro diario, después de una verificación propia." },
        { term: "Calidad", desc: "Ordené nueve hallazgos por severidad, llevé las correcciones a producción y verifiqué cada una con flutter analyze y flutter build web." },
      ]} />
      <CaseContact name="Milestone" />
      <CaseEnd next="/case-study/iupi" nextLabel="Ver IUPI" />
    </CaseShell>
  );
}
