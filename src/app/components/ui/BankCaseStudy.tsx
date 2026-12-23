import { ExternalLink } from "lucide-react";
import logo from "../../../imports/fig-bank-logo.webp";
import sLogin from "../../../imports/fig-bank-login.webp";
import sBio from "../../../imports/fig-bank-bio.webp";
import sHome from "../../../imports/fig-bank-home.webp";
import sHuella from "../../../imports/fig-bank-huella.webp";
import sNotif from "../../../imports/fig-bank-notif.webp";
import sContactos from "../../../imports/fig-bank-contactos.webp";
import sWeb from "../../../imports/fig-bank-web.webp";
import { Button } from "../ds/Button";
import { scrollBehavior } from "../../utils/motion";
import { ContributionSection, Shot } from "./CaseStudyParts";
import { CaseContact, CaseEnd, CaseHero, CaseShell, Decisions, Ficha, HeroShots, IdentityBoard, ProblemSection, Reflection, Results, Rows, Stage, Versus } from "./CaseKit";
import { Evidence } from "./Evidence";
import { PROBLEM_DOCS, SCOPE_DOCS, VALIDATION_DOCS } from "./BankEvidence";
import { WireFlow, type Step } from "./WireFlow";

/* Recorrido sobre las pantallas del prototipo. */
const TRANSFERIR: Step[] = [
  { src: sHome, tap: [32, 50] },
  { src: sContactos, tap: [50, 92] },
  { src: sHuella, tap: [50, 85] },
];

export function BankCaseStudy() {
  return (
    <CaseShell title="Mas+ Bank" theme="case-bank" sections={[
      ["resultados", "Resultados"], ["empatizar", "El problema"], ["decisiones", "Decisiones"], ["definir", "Alcance"],
      ["idear", "Identidad"], ["prueba", "Validación"], ["reflexion", "Aprendizajes"],
    ]}>
      <CaseHero logo={logo} logoAlt="Logo de Mas+ Bank" eyebrow="Caso de estudio · Mas+ Bank"
        title="Mas+ Bank:" accent="una banca que no se siente un trámite"
        description="Banca digital para personas y empresas, diseñada desde cero para celular y computadora."
        tags={["UX/UI Designer", "Proyecto No Country", "2025"]}
        visual={<HeroShots shots={[
          { src: sHome, alt: "Inicio mobile con cuentas, accesos rápidos y servicios por vencer" },
          { src: sContactos, alt: "Elegir a quién transferir" },
        ]} />}>
        <Button href="https://www.figma.com/proto/yW44WZR6kdyE271Cpys0Dp/MVP-Mas-Bank?node-id=1-12371" target="_blank" rel="noopener noreferrer">
          Ver prototipo
          <ExternalLink aria-hidden="true" className="size-(--size-icon)" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </Button>
        <Button variant="secondary" onClick={() => document.getElementById("decisiones")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}>Ver decisiones</Button>
      </CaseHero>

      <Ficha tools={["Figma", "Illustrator", "Photoshop", "Lápiz y Papel"]} items={[
        ["Rol", "UX/UI Designer"],
        ["Duración", "4 semanas"],
        ["Equipo", "Proyecto individual"],
        ["Punto de partida", "Sin brief, sin cliente y sin usuarios asignados"],
      ]} />

      <Results title="De una hoja en blanco a una banca completa"
        lead="Sin documento de partida, la investigación hizo de brief."
        value="5" text="flujos resueltos: acceso, perfiles, transferencias, envíos programados y seguridad"
        stats={[
          { val: "20+", unit: "pantallas en alta fidelidad" },
          { val: "2 formatos", unit: "celular y computadora, con un mismo design system" },
        ]} />

      <ProblemSection title="Mucho para hacer, poco para lograr"
        lead="Comparé dos bancos digitales locales y dos internacionales. Cada uno resolvía bien una parte y dejaba otra pendiente."
        quote="Las apps bancarias locales priorizan la funcionalidad sobre la claridad.">
        <Rows head={["Lo que hacen bien", "Lo que quedaba por resolver"]} items={[
          ["Brubank: ingreso fluido y seguridad que da respuesta", "Un historial más fácil de leer"],
          ["Wilobank: cuentas simples", "Programar envíos sin tantos pasos"],
          ["N26: flujos cortos y poca carga", "Varios perfiles en una misma app"],
          ["Revolut: claridad en todos los dispositivos", "Adaptarse a cómo se usa la plata acá"],
        ]} />
        <Evidence docs={PROBLEM_DOCS} />
      </ProblemSection>

      <Decisions title="Cuatro decisiones para operar con confianza" items={[
        { title: "La huella es la puerta principal", problem: "Usuario y contraseña hacen sentir la seguridad como un obstáculo.", decision: "Un saludo por nombre y la huella como acción principal.", shot: { src: sLogin, alt: "Ingreso: ¡Hola Andrés!, contraseña e Ingresar con huella" } },
        { title: "Revisar antes de enviar", problem: "Una transferencia equivocada cuesta caro.", decision: "Un resumen editable y la huella como segunda confirmación.", shot: { src: sHuella, alt: "Transferencia: verificá que todo esté correcto y autenticá con tu huella" } },
        { title: "Siempre se ve qué está pasando", problem: "Una espera en silencio hace dudar si la app respondió.", decision: "Cada acción tiene un estado intermedio visible.", shot: { src: sBio, alt: "Validación biométrica en curso" } },
        { title: "Si alguien entra, te enterás", problem: "La seguridad que no se ve no tranquiliza.", decision: "Un aviso cuando se inicia sesión en otro dispositivo.", shot: { src: sNotif, alt: "Notificación de inicio de sesión en otro dispositivo" } },
      ]} />

      <Stage id="definir" stage="Alcance" title="Cada flujo responde a una necesidad concreta"
        lead="En cuatro semanas no entraba todo. Partí de lo que cada perfil necesita resolver y dejé afuera inversiones y tarjetas."
        visual={<WireFlow steps={TRANSFERIR} label="Recorrido: del inicio se elige Enviar, se eligen beneficiarios y se confirma con huella" />}>
        <Rows head={["Necesidad", "Respuesta"]} items={[
          ["Persona: transferir rápido y sin errores", "Un flujo corto con doble confirmación"],
          ["Empresa: ver varias cuentas sin cambiar de app", "Perfiles Individual y Empresa, a un toque"],
          ["Quien paga lo mismo cada mes: no olvidarse", "Envíos programados"],
          ["Quien administra: controlar los accesos", "Panel de seguridad e historial"],
        ]} />
        <Evidence docs={SCOPE_DOCS} />
      </Stage>

      <Stage id="idear" alt stage="Identidad" title="«Con Mas, hacés más»"
        lead="El nombre da vuelta el problema: más resultado con menos pasos. El signo + habla de sumar cuentas y perfiles."
        visual={<img src={logo} alt="Logo de Mas+ Bank" loading="lazy" className="mx-auto w-44 rounded-card-featured" />}>
        <Versus no={["Descartado", "El azul bancario", "Es lo que se espera de un banco. Repetirlo era no decidir nada."]}
          yes={["Elegido", "Violeta", "Se distingue y se acerca a un público más joven, sin perder seriedad. Fue una decisión de criterio, no de una prueba."]} />
        <IdentityBoard type="Poppins en los títulos e Inter en la interfaz" colors={[
          { hex: "#830AD1", name: "Violeta", role: "Marca y acciones" },
          { hex: "#DDD6FE", name: "Violeta claro", role: "Fondos y apoyos", dark: true },
          { hex: "#1F2937", name: "Neutro", role: "Texto" },
        ]} />
      </Stage>

      <Stage id="prueba" stage="Validación" title="Verse igual en todos lados también da confianza"
        lead="Sin usuarios reales, evalué cuatro heurísticas clave en finanzas. La consistencia entre pantallas fue la que más pesó."
        visual={
          <div className="relative pb-6 pr-10 sm:pr-14">
            <Shot src={sWeb} alt="Ingreso de Mas+ Bank en computadora" className="w-full" />
            <Shot src={sLogin} alt="El mismo ingreso en celular" className="absolute bottom-0 right-0 w-[24%] rounded-card!" />
          </div>
        }>
        <Rows head={["Qué evalué", "Dónde se ve"]} items={[
          ["Que siempre se sepa qué pasa", "Cargas, confirmaciones y estados vacíos"],
          ["Que todo se comporte igual", "Un mismo sistema en celular y computadora"],
          ["Que sea difícil equivocarse", "Confirmación doble en lo que no se puede deshacer"],
          ["Que no haga falta recordar", "Etiquetas visibles en toda la navegación"],
        ]} />
        <Evidence docs={VALIDATION_DOCS} />
      </Stage>

      <Reflection alt title="Lo que me llevo" cards={[
        ["Sin brief, el proceso ordena", "Cada decisión tuvo que apoyarse en algo investigado."],
        ["La confianza se diseña", "No alcanza con ser seguro: se tiene que notar."],
        ["Mi evaluación no reemplaza a nadie", "El próximo paso es probarlo con personas."],
      ]} roadmap={["Pruebas con usuarios", "Notificaciones push", "Inversiones y tarjetas"]} />

      <ContributionSection items={[
        { term: "Investigación", desc: "Análisis de hábitos de uso financiero en Argentina y benchmark de apps locales e internacionales, que llevó a definir tres perfiles: individual, empresa y administrador." },
        { term: "Arquitectura y alcance", desc: "Mapa de la app y cinco flujos críticos, con acceso biométrico, perfiles múltiples y transferencias." },
        { term: "Identidad y design system", desc: "Identidad de marca y sistema reutilizable para mobile y desktop." },
        { term: "Alta fidelidad", desc: "Más de 20 pantallas en Figma, con estados de carga, confirmaciones y estados vacíos." },
        { term: "Validación", desc: "Evaluación heurística con 4 principios de Nielsen, sin usuarios reales." },
      ]} />
      <CaseContact name="Mas+ Bank" />
      <CaseEnd />
    </CaseShell>
  );
}
