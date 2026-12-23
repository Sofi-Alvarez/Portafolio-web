/** Documentación del caso IUPI. */
import { Block, DocTable, Gallery, Grid, List, Note } from "./DocParts";
import type { Doc } from "./Evidence";
import pExploracion from "../../../imports/iupi-exploracion.webp";
import pErrores from "../../../imports/iupi-errores.webp";
import pOnboarding from "../../../imports/iupi-onboarding.webp";
import pInicio from "../../../imports/iupi-dashboard.webp";
import pCapital from "../../../imports/iupi-capital.webp";
import pMercado from "../../../imports/iupi-mercado.webp";
import pCripto from "../../../imports/iupi-cripto.webp";
import pComunidad from "../../../imports/iupi-comunidad.webp";
import fCapital from "../../../imports/fig-iupi-home-capital.webp";
import fCripto from "../../../imports/fig-iupi-home-cripto.webp";
import fPerfil from "../../../imports/fig-iupi-perfil.webp";
import fAgregar from "../../../imports/fig-iupi-objetivos.webp";
import fInvertir from "../../../imports/fig-iupi-invertir.webp";

export const ONBOARDING_DOCS: Doc[] = [
  {
    name: "Arquitectura del MVP", fact: "5 áreas, del registro a la comunidad",
    title: "Dos mercados dentro de una sola estructura",
    lead: "Capitales y cripto tienen horarios y riesgos distintos. Los reuní en un área, para que el resto de la app no se duplique.",
    body: (
      <>
        <Grid three>
          <Block title="Registro"><List items={["Correo o teléfono", "Código de verificación", "Validación de identidad"]} /></Block>
          <Block title="Onboarding"><List items={["Paso a paso guiado", "Perfil de riesgo", "Tutorial interactivo"]} /></Block>
          <Block title="Inicio"><List items={["Resumen de inversiones", "Objetivos de ahorro", "Actividad reciente"]} /></Block>
          <Block tag="El diferencial" title="Inversiones"><List items={["Mercado de capitales", "Mercado cripto", "Simulador"]} /></Block>
          <Block title="Comunidad"><List items={["Noticias financieras", "Educación integrada", "Consejos"]} /></Block>
        </Grid>
        <Note>El recorrido crítico del MVP va del registro al detalle de un instrumento.</Note>
      </>
    ),
  },
];

export const IDENTITY_DOCS: Doc[] = [
  {
    name: "Sistema de componentes", fact: "4 niveles, con lógica atómica",
    title: "Los mismos componentes para dos tonos distintos",
    lead: "Capital es más formal y Cripto, más dinámico. El sistema mantiene la coherencia entre los dos.",
    body: (
      <DocTable caption="Componentes por nivel" head={["Nivel", "Componentes"]} rows={[
        ["Átomos", "Botones, campos, íconos y etiquetas"],
        ["Moléculas", "Tarjetas de inversión, grupos de formulario, ítems de navegación y alertas"],
        ["Organismos", "Módulos del inicio, pasos del onboarding, lista de inversiones y barra inferior"],
        ["Plantillas", "Capital, Cripto, perfil y notificaciones"],
      ]} />
    ),
  },
];

export const PROTOTYPE_DOCS: Doc[] = [
  {
    name: "Bocetos en papel", fact: "8 láminas, de la bienvenida a la comunidad",
    title: "Primero, todo el recorrido a mano",
    lead: "Pensé el flujo completo en papel antes de abrir Figma, incluidos los errores y las esperas.",
    body: <Gallery wide items={[["Ingreso y registro", pExploracion], ["Perfil de inversor", pOnboarding], ["Verificación y errores", pErrores], ["Inicio", pInicio], ["Mi portfolio", pCapital], ["Mercado", pMercado], ["Billetera y movimientos", pCripto], ["Comunidad", pComunidad]]} />,
  },
  {
    name: "Pantallas finales", fact: "5 pantallas en alta fidelidad",
    title: "Lo que recibió el equipo de desarrollo",
    lead: "Los cinco flujos se entregaron en Figma con la etiqueta «Ready for dev».",
    body: <Gallery items={[["Inicio de Capital", fCapital], ["Inicio de Cripto", fCripto], ["Completar perfil", fPerfil], ["Agregar dinero", fAgregar], ["Detalle de un instrumento", fInvertir]]} />,
  },
];

export const VALIDATION_DOCS: Doc[] = [
  {
    name: "Evaluación heurística", fact: "10 criterios de Nielsen: 9 resueltos, 1 para la V2",
    title: "Diez criterios, revisados en equipo",
    lead: "No hubo pruebas con usuarios. Revisamos los flujos entre todos y registramos qué cambió en cada punto.",
    body: (
      <DocTable caption="Las 10 heurísticas de Nielsen en IUPI" head={["Heurística", "Cómo se aplica", "Qué cambió"]} rows={[
        ["Visibilidad del estado", "Progreso en el onboarding y estados de carga", "Sumamos una barra de progreso y una carga con esqueleto"],
        ["Lenguaje del mundo real", "Términos para quien no tiene experiencia", "Simplificamos las etiquetas de Capital"],
        ["Control y libertad", "Volver atrás en cada paso", "Sin cambios: estaba desde el primer wireframe"],
        ["Consistencia", "Un sistema para Capital y Cripto", "Unificamos las tarjetas de los dos mercados"],
        ["Prevención de errores", "Validación mientras se completa", "Sumamos un resumen antes de confirmar la operación"],
        ["Reconocer antes que recordar", "Accesos directos en el inicio", "Sumamos «Mis inversiones» al inicio"],
        ["Flexibilidad y eficiencia", "Onboarding más corto para quien tiene experiencia", "Quedó para la V2"],
        ["Diseño minimalista", "Nada decorativo que compita con los datos", "Sin cambios"],
        ["Recuperarse de un error", "Mensajes con una acción sugerida", "Reescribimos los errores para decir qué hacer"],
        ["Ayuda", "Aclaraciones y contenido educativo", "Sumamos explicaciones en el flujo de capitales"],
      ]} />
    ),
  },
];
