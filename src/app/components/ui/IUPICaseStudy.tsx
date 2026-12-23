import { Check, ExternalLink, Minus } from "lucide-react";
import logo from "../../../imports/IUPI logo.webp";
import homeCapital from "../../../imports/fig-iupi-home-capital.webp";
import homeCripto from "../../../imports/fig-iupi-home-cripto.webp";
import shotPerfil from "../../../imports/fig-iupi-perfil.webp";
import shotAgregar from "../../../imports/fig-iupi-objetivos.webp";
import shotInvertir from "../../../imports/fig-iupi-invertir.webp";
import wLogin from "../../../imports/wire-iupi-e1.webp";
import wRegistro from "../../../imports/wire-iupi-e2.webp";
import wCompletar from "../../../imports/wire-iupi-e3.webp";
import wInversor from "../../../imports/wire-iupi-o3.webp";
import wCodigo from "../../../imports/wire-iupi-r0.webp";
import wOk from "../../../imports/wire-iupi-r1.webp";
import wError from "../../../imports/wire-iupi-r2.webp";
import wHome from "../../../imports/wire-iupi-home.webp";
import certificado from "../../../imports/iupi-certificado.png";
import { Button } from "../ds/Button";
import { Table, Td, Th, Tr } from "../ds/Table";
import { scrollBehavior } from "../../utils/motion";
import { ContributionSection, FadeSection } from "./CaseStudyParts";
import { CaseContact, CaseEnd, CaseHero, CaseShell, Decisions, Ficha, HeroShots, IdentityBoard, Pair, ProblemSection, Reflection, Results, Rows, Stage, Versus } from "./CaseKit";
import { Evidence } from "./Evidence";
import { IDENTITY_DOCS, ONBOARDING_DOCS, PROTOTYPE_DOCS, VALIDATION_DOCS } from "./IUPIEvidence";
import { WireFlow, type Step } from "./WireFlow";

/* Recorridos sobre los bocetos en papel. */
const ACCESO: Step[] = [
  { src: wLogin, tap: [66, 87] },
  { src: wRegistro, tap: [50, 74] },
  { src: wCompletar, tap: [50, 80] },
  { src: wInversor },
];
const VERIFICAR: Step[] = [
  { src: wCodigo, tap: [50, 63] },
  { src: wError, tap: [52, 80] },
  { src: wCodigo, tap: [50, 63] },
  { src: wOk },
];

const BENCHMARK = [
  { app: "IOL Invertir", para: "Quien ya invierte", capital: true, cripto: false },
  { app: "Cocos Capital", para: "Quien ya invierte", capital: true, cripto: true },
  { app: "Mercado Pago", para: "Uso diario", capital: false, cripto: true },
  { app: "Ualá", para: "Uso diario", capital: false, cripto: false },
  { app: "Naranja X", para: "Uso diario", capital: false, cripto: false },
  { app: "IUPI", para: "Uso diario", capital: true, cripto: true },
];

function Has({ value }: { value: boolean }) {
  const Icon = value ? Check : Minus;
  return <><Icon aria-hidden="true" className={`size-5 ${value ? "text-link" : "text-ink-muted"}`} /><span className="sr-only">{value ? "Sí" : "No"}</span></>;
}

export function IUPICaseStudy() {
  return (
    <CaseShell title="IUPI" theme="case-iupi" sections={[
      ["resultados", "Resultados"], ["empatizar", "El problema"], ["decisiones", "Decisiones"], ["definir", "Onboarding"],
      ["idear", "Identidad"], ["prototipar", "Prototipo"], ["prueba", "Validación"], ["reflexion", "Aprendizajes"],
    ]}>
      <CaseHero logo={logo} logoAlt="Logo de IUPI, ahorro e inversiones" eyebrow="Caso de estudio · IUPI"
        title="IUPI:" accent="invertir desde la billetera de todos los días"
        description="Una app para que cualquier persona pueda ahorrar e invertir, aunque nunca lo haya hecho."
        tags={["UX/UI Designer", "Hackathon No Country", "2025"]}
        visual={<HeroShots shots={[
          { src: homeCapital, alt: "Inicio de IUPI en la sección Capital, en azul" },
          { src: shotInvertir, alt: "Detalle de un instrumento, con su gráfico" },
        ]} />}>
        <Button href="https://www.figma.com/proto/l5F2V6tPaMkSCUYLInM8rQ/H4-03-Fintech?node-id=18-72" target="_blank" rel="noopener noreferrer">
          Ver prototipo
          <ExternalLink aria-hidden="true" className="size-(--size-icon)" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </Button>
        <Button variant="secondary" onClick={() => document.getElementById("decisiones")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}>Ver decisiones</Button>
      </CaseHero>

      <Ficha tools={["Figma", "Illustrator", "Photoshop", "Lápiz y Papel", "Notion", "Jira"]} items={[
        ["Rol", "UX/UI Designer, de la investigación al handoff"],
        ["Duración", "5 semanas"],
        ["Equipo", "Front-end, back-end, QA, PM y diseño"],
        ["Contexto", "Simulación laboral con 10 equipos en competencia"],
      ]} />

      <Results title="Un MVP completo, listo para desarrollo"
        lead="Lo presentamos en el Demo Day ante evaluadores de la industria fintech, que destacaron la claridad del flujo y la propuesta de valor."
        value="5" text="flujos entregados al equipo de front-end: registro, onboarding, inicio, capitales y cripto"
        proof={{ src: certificado, alt: "Certificado de participación en el hackathon de No Country" }}
        stats={[
          { val: "9/10", unit: "heurísticas de Nielsen resueltas, según la revisión del equipo" },
          { val: "2 mercados", unit: "con reglas distintas, en una misma app" },
        ]} />

      <ProblemSection title="Invertir quedaba lejos de la billetera de todos los días"
        lead="Cocos ya unía capitales y cripto, pero le habla a quien ya invierte. Las billeteras de uso diario no ofrecían los dos mercados."
        quote="Nuestra persona quiere superar al plazo fijo y al dólar, pero no se define como inversora.">
        <FadeSection>
          <Table caption="Qué ofrecía cada plataforma" className="relative max-sm:[&_table]:min-w-0 max-sm:px-1 max-sm:[&_td]:px-2 max-sm:[&_th]:px-2 max-sm:[&_th]:tracking-normal">
            <thead><tr><Th>Plataforma</Th><Th className="max-sm:hidden">Pensada para</Th><Th>Capitales</Th><Th>Cripto</Th></tr></thead>
            <tbody>
              {BENCHMARK.map(({ app, para, capital, cripto }) => (
                <Tr key={app} className={app === "IUPI" ? "bg-action/10" : ""}>
                  <Td first>{app}</Td><Td className="max-sm:hidden">{para}</Td><Td><Has value={capital} /></Td><Td><Has value={cripto} /></Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </FadeSection>
      </ProblemSection>

      <Decisions title="Cuatro decisiones para invertir sin experiencia" items={[
        { title: "Dos mercados, un mismo inicio", problem: "Capitales y cripto tienen horarios, instrumentos y riesgos distintos.", decision: "Un selector cambia de mercado y de color. La estructura no cambia.", shot: { src: homeCripto, alt: "Inicio de la sección Cripto, con acentos en naranja" } },
        { title: "Antes de pedir datos, explico para qué", problem: "Un formulario largo al empezar genera desconfianza.", decision: "Una pantalla previa cuenta para qué sirven y cuánto lleva.", shot: { src: shotPerfil, alt: "Completar perfil, con el botón Empezar ahora" } },
        { title: "Una pregunta por pantalla", problem: "Quien recién empieza duda con cada campo.", decision: "Cuánto agregar, con el dinero disponible a la vista.", shot: { src: shotAgregar, alt: "¿Cuánto dinero querés agregar?, con el disponible en cuenta" } },
        { title: "Primero lo esencial, después el detalle", problem: "La pantalla de un instrumento puede abrumar a quien nunca operó.", decision: "Precio y evolución arriba. El gráfico se puede ocultar.", shot: { src: shotInvertir, alt: "Detalle de un instrumento: precio, gráfico que se puede ocultar y cotizaciones" } },
      ]} />

      <Stage id="definir" stage="Onboarding" title="Conocer a la persona antes de mostrarle dónde invertir"
        lead="El registro termina en el perfil de inversor: de ahí salen las recomendaciones. Lo resolví primero en papel."
        visual={<WireFlow steps={ACCESO} frame="aspect-[9/16]" label="Recorrido en papel: ingreso, registro, completar perfil y perfil de inversor" />}>
        <Versus no={["Quedó para la V2", "Un camino corto", "Para quien ya tiene experiencia y no necesita la guía."]}
          yes={["Elegimos para el MVP", "El perfil completo para todos", "Con cinco semanas, priorizamos a quien nunca invirtió: sin perfil de riesgo no hay recomendación posible."]} />
        <Evidence docs={ONBOARDING_DOCS} />
      </Stage>

      <Stage id="idear" alt stage="Identidad" title="Confianza, sin la frialdad de un banco"
        lead="Diseñé el logo, la paleta y los íconos. El color también orienta: dice en qué mercado estás."
        visual={<img src={logo} alt="Logo de IUPI" loading="lazy" className="w-full rounded-card bg-white" />}>
        <IdentityBoard type="Inter" colors={[
          { hex: "#004AAC", name: "Azul", role: "Capitales: solidez" },
          { hex: "#FFA400", name: "Ámbar", role: "Cripto: energía", dark: true },
        ]} />
        <Evidence docs={IDENTITY_DOCS} />
      </Stage>

      <Stage id="prototipar" stage="Prototipo" title="El inicio casi no cambió desde el papel"
        lead="Resolver la estructura a mano dejó la alta fidelidad para lo visual. Los dos mercados comparten los mismos componentes."
        visual={<Pair items={[
          { when: "Antes", src: wHome, alt: "Boceto en papel del inicio" },
          { when: "Después", src: homeCapital, alt: "Inicio en alta fidelidad" },
        ]} />}>
        <Evidence docs={PROTOTYPE_DOCS} />
      </Stage>

      <Stage id="prueba" alt stage="Validación" title="Sin usuarios reales, revisamos con heurísticas"
        lead="El equipo cruzó revisiones de cada flujo. Los mayores cambios fueron en el onboarding y en el paso entre mercados."
        visual={<WireFlow steps={VERIFICAR} frame="aspect-[9/16]" label="Recorrido en papel: código de verificación, error con opción de reintentar y verificación completada" />}>
        <Rows head={["Qué revisamos", "Qué cambió"]} items={[
          ["¿Se sabe cuánto falta?", "Barra de progreso en el registro"],
          ["¿Se entiende sin saber de finanzas?", "«Invertir» en lugar de «operar», y etiquetas más simples"],
          ["¿Se puede evitar un error?", "Resumen de la operación antes de confirmar"],
          ["¿Los dos mercados se sienten iguales?", "Un mismo estilo de tarjetas"],
        ]} />
        <Evidence docs={VALIDATION_DOCS} />
      </Stage>

      <Reflection title="Lo que me llevo" cards={[
        ["Integrar no es mezclar", "Dos mercados pueden compartir pantalla si cada uno conserva sus reglas."],
        ["Las palabras también incluyen", "Un término técnico deja afuera a quien recién empieza."],
        ["Falta la prueba principal", "Verla en manos de alguien que nunca invirtió."],
      ]} />

      <ContributionSection background="bg-alt" items={[
        { term: "Investigación", desc: "Análisis de competencia directa (IOL Invertir, Cocos Capital) e indirecta (Ualá, Naranja X, Mercado Pago) y detección del diferencial." },
        { term: "Arquitectura", desc: "Dos ecosistemas, Capital y Cripto, dentro de una sola app sin confundir al usuario." },
        { term: "Identidad", desc: "Sistema visual que transmite confianza sin la frialdad de la banca tradicional." },
        { term: "Flujos y prototipo", desc: "5 flujos críticos y un MVP listo para entregar a desarrollo." },
        { term: "Validación", desc: "Heurísticas de Nielsen sobre cada pantalla, revisiones cruzadas con el equipo y presentación en el Demo Day." },
      ]} />
      <CaseContact name="IUPI" />
      <CaseEnd />
    </CaseShell>
  );
}
