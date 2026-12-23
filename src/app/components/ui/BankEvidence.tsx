/** Documentación del caso Mas+ Bank. */
import { Block, DocTable, Gallery, Grid, List, Note } from "./DocParts";
import type { Doc } from "./Evidence";
import sLogin from "../../../imports/fig-bank-login.webp";
import sBio from "../../../imports/fig-bank-bio.webp";
import sHome from "../../../imports/fig-bank-home.webp";
import sContactos from "../../../imports/fig-bank-contactos.webp";
import sHuella from "../../../imports/fig-bank-huella.webp";
import sNotif from "../../../imports/fig-bank-notif.webp";

export const PROBLEM_DOCS: Doc[] = [
  {
    name: "Perfiles e historias de usuario", fact: "3 perfiles y 3 historias",
    title: "Una misma app, tres maneras de usar la plata",
    lead: "Sin usuarios asignados, los perfiles salieron del análisis de hábitos financieros en Argentina y del benchmark.",
    body: (
      <>
        <Grid three>
          <Block title="Individual"><p>Usa la banca personal todos los días. Prioriza velocidad, seguridad y claridad.</p></Block>
          <Block title="Empresa"><p>Maneja varias cuentas y necesita ver los movimientos en un solo lugar.</p></Block>
          <Block title="Administrador"><p>Supervisa, controla los accesos y revisa el historial completo.</p></Block>
        </Grid>
        <DocTable caption="Historias de usuario" head={["Como", "Quiero", "Para"]} rows={[
          ["Usuario individual", "Transferir en pocos pasos", "Evitar errores y demoras"],
          ["Empresa", "Ver varias cuentas en un panel", "No cambiar de aplicación"],
          ["Usuario recurrente", "Programar envíos automáticos", "No olvidar los pagos fijos"],
        ]} />
      </>
    ),
  },
];

export const SCOPE_DOCS: Doc[] = [
  {
    name: "Arquitectura de información", fact: "5 áreas principales",
    title: "Cada área responde a algo que se necesita hacer",
    lead: "Busqué rutas claras y sin callejones sin salida, sobre todo donde se mueve plata o se dan accesos.",
    body: (
      <Grid three>
        <Block title="Acceso"><List items={["Ingreso", "Biometría", "PIN"]} /></Block>
        <Block title="Cuentas"><List items={["Individual", "Empresa", "Saldo"]} /></Block>
        <Block title="Transferencias"><List items={["Simples", "Programadas", "Historial"]} /></Block>
        <Block title="Seguridad"><List items={["Alertas", "Control de accesos", "Panel"]} /></Block>
        <Block title="Perfil"><List items={["Datos", "Configuración", "Soporte"]} /></Block>
      </Grid>
    ),
  },
  {
    name: "Pantallas del prototipo", fact: "6 pantallas clave en celular",
    title: "Siempre se sabe qué pasó y qué sigue",
    lead: "Del ingreso a la transferencia, cada paso confirma el anterior.",
    body: <Gallery items={[["Ingreso", sLogin], ["Validación biométrica", sBio], ["Inicio", sHome], ["Elegir destinatario", sContactos], ["Confirmar con huella", sHuella], ["Aviso de seguridad", sNotif]]} />,
  },
];

export const VALIDATION_DOCS: Doc[] = [
  {
    name: "Evaluación heurística", fact: "4 criterios de Nielsen, por flujo",
    title: "Elegí los cuatro que más pesan cuando hay plata en juego",
    lead: "Es mi propia evaluación, sin usuarios reales. Ordena el diseño, pero no reemplaza una prueba.",
    body: (
      <>
        <DocTable caption="Heurísticas por flujo" head={["Heurística", "Flujo clave", "Cómo se resuelve"]} rows={[
          ["Visibilidad del estado", "Transferencias", "Carga, confirmación y estados vacíos en cada paso"],
          ["Consistencia", "Todos", "Un mismo design system en todas las pantallas"],
          ["Prevención de errores", "Envíos programados", "Doble confirmación en acciones que no se pueden deshacer"],
          ["Reconocer antes que recordar", "Acceso biométrico", "Etiquetas siempre visibles"],
        ]} />
        <Note>Lo que aprendí: en un producto financiero, la consistencia visual es parte de la confianza.</Note>
      </>
    ),
  },
];
