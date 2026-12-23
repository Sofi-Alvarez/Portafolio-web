/** Documentación del caso Bookie. */
import { Card } from "../ds/Card";
import { Block, DocTable, Gallery, Grid, List, Note } from "./DocParts";
import type { Doc } from "./Evidence";
import sRegistro from "../../../imports/fig-bookie-registro.webp";
import sBiblio from "../../../imports/fig-bookie-biblioteca.webp";
import sInfo from "../../../imports/fig-bookie-info.webp";
import sMapa from "../../../imports/fig-bookie-mapa.webp";
import sLectura from "../../../imports/fig-bookie-lectura.webp";
import sCrear from "../../../imports/fig-bookie-crear.webp";
import sEscribir from "../../../imports/fig-bookie-escritura.webp";

export const PROBLEM_DOCS: Doc[] = [
  {
    name: "Benchmark", fact: "Wattpad, Galatea y Sueñavela, en 3 ejes",
    title: "Buenas para leer, ninguna para salir",
    lead: "Comparé cómo reciben a la persona, cómo le hablan y cómo usan el espacio.",
    body: (
      <>
        <DocTable caption="Comparación por eje" head={["App", "Ingreso", "Lenguaje", "Diseño"]} rows={[
          ["Wattpad", "4 pasos, o 3 con correo", "Cercano y coherente, con llamados a la acción claros", "Contraste fuerte entre tamaños y colores"],
          ["Galatea", "2 pasos, con recompensas", "Textos cortados que esconden información", "Mucho contenido y poco espacio para leer"],
          ["Sueñavela", "1 paso, con recompensas", "Claro y cercano desde el inicio", "Buen espacio en blanco, con partes muy chicas"],
        ]} />
        <Grid three>
          <Block tag="A favor y en contra" title="Wattpad"><List items={["Variedad de contenido", "Música y ajustes al leer", "Sin opciones para personas con discapacidad"]} /></Block>
          <Block tag="A favor y en contra" title="Galatea"><List items={["Audiolibros", "Color y tamaño ajustables", "App lenta, con partes que no funcionan"]} /></Block>
          <Block tag="A favor y en contra" title="Sueñavela"><List items={["El libro responde al leer", "Herramientas de legibilidad", "Sin opciones para personas con discapacidad"]} /></Block>
        </Grid>
        <Note>Las tres comparten una lectura pasiva, separada del lugar. Ahí estaba el diferencial de Bookie.</Note>
      </>
    ),
  },
  {
    name: "Público objetivo", fact: "2 grupos, de 16 a 34 años",
    title: "Leen en el celular y buscan formatos cómodos",
    lead: "Definí dos grupos a partir de sus hábitos de lectura digital.",
    body: (
      <Grid>
        <Block tag="16 a 24 años" title="Ficción en el celular"><List items={["Usan mucho Wattpad, Kindle y otras apps", "Prefieren ficción juvenil, romance y fantasía", "También leen en tablets y lectores electrónicos"]} /></Block>
        <Block tag="25 a 34 años" title="Lectura variada"><List items={["Novelas, autoayuda y aprendizaje", "Leen desde plataformas móviles", "Relacionan la lectura con su desarrollo personal"]} /></Block>
      </Grid>
    ),
  },
  {
    name: "User persona", fact: "Alejandra, lectora y escritora",
    title: "Alejandra quiere que leer la saque de la rutina",
    lead: "Tiene 24 años, vive en Bogotá, es psicóloga y trabaja de manera remota. Lee y escribe desde chica.",
    body: (
      <>
        <Card className="p-5"><p className="text-body-lg leading-normal text-ink">«Me gustaría conectar con otras alternativas para poder disfrutar la lectura de otra manera.»</p></Card>
        <Grid three>
          <Block title="Busca"><List items={["Sostener el hábito de leer y escribir", "Conocer lugares y culturas", "Mejorar sus textos con experiencias"]} /></Block>
          <Block title="Le frustra"><List items={["Aburrirse rápido", "No encontrar propuestas distintas", "Que le cueste crecer como escritora"]} /></Block>
          <Block title="La motiva"><List items={["Vivir experiencias nuevas", "Unir sus hobbies con su desarrollo", "Que reconozcan su primer libro"]} /></Block>
        </Grid>
      </>
    ),
  },
];

export const USERS_DOCS: Doc[] = [
  {
    name: "Arquitectura de información", fact: "5 áreas y 15 pantallas",
    title: "Todo pasa por la transición entre leer y caminar",
    lead: "El cliente traía una historia de usuario, no pantallas. Este mapa fue el primer paso para convertirla en una app.",
    body: (
      <Grid three>
        <Block title="Ingreso"><List items={["Registro", "Perfil", "Recorrido inicial"]} /></Block>
        <Block title="Exploración"><List items={["Historias", "Mapa con GPS", "Filtros"]} /></Block>
        <Block tag="El punto crítico" title="Lectura"><List items={["Capítulo", "Desbloqueo por GPS", "Transición al próximo lugar"]} /></Block>
        <Block title="Creación"><List items={["Nueva historia", "Elegir el lugar", "Publicar"]} /></Block>
        <Block title="Perfil"><List items={["Historial", "Logros", "Configuración"]} /></Block>
      </Grid>
    ),
  },
  {
    name: "Flujos del MVP", fact: "4 flujos navegables",
    title: "Cuatro recorridos que no se pisan",
    lead: "Cada uno responde a una necesidad distinta. Unirlos habría generado confusión.",
    body: (
      <DocTable caption="Flujos entregados" head={["Flujo", "Qué resuelve"]} rows={[
        ["Registro y bienvenida", "Primer contacto, perfil lector y explicación de la mecánica"],
        ["Historias y mapa", "Encontrar historias que suceden cerca"],
        ["Lectura con GPS", "Abrir un capítulo al llegar a su ubicación"],
        ["Creación y publicación", "Escribir una historia y anclarla a lugares reales"],
      ]} />
    ),
  },
  {
    name: "Pantallas del prototipo", fact: "7 pantallas en alta fidelidad",
    title: "Del ingreso a escribir el propio capítulo",
    lead: "Se apoyan en un UI Kit con tipografías, colores, íconos propios y componentes reutilizables.",
    body: <Gallery items={[["Ingreso", sRegistro], ["Biblioteca", sBiblio], ["Ficha del libro", sInfo], ["Mapa", sMapa], ["Lectura", sLectura], ["Nueva historia", sCrear], ["Escribir un capítulo", sEscribir]]} />,
  },
];

export const ITERATION_DOCS: Doc[] = [
  {
    name: "Evaluación heurística", fact: "Los 4 criterios que más pesaron",
    title: "Que nunca haga falta adivinar dónde seguir",
    lead: "Revisé los flujos con las heurísticas de Nielsen. Estas cuatro definieron la transición entre leer y caminar.",
    body: (
      <DocTable caption="Heurísticas aplicadas" head={["Heurística", "Cómo se aplica en Bookie"]} rows={[
        ["Visibilidad del estado", "La transición muestra el avance, el próximo lugar y la distancia"],
        ["Control y libertad", "Se vuelve al mapa desde cualquier punto, sin perder el progreso"],
        ["Consistencia", "El mismo UI Kit en los cuatro flujos"],
        ["Reconocer antes que recordar", "El mapa sirve de referencia: no hay que memorizar ubicaciones"],
      ]} />
    ),
  },
  {
    name: "Criterios del cliente", fact: "4 criterios, revisados con el Product Owner",
    title: "Qué esperaba el cliente y qué recibió",
    lead: "Las revisiones semanales sirvieron para comprobar que el flujo contara la historia que tenía en mente.",
    body: (
      <DocTable caption="Criterios de entrega" head={["Criterio", "Resultado"]} rows={[
        ["Funcionalidades", "4 flujos completos, entregados al equipo de desarrollo"],
        ["Interpretación del pedido", "El desbloqueo por GPS se pudo recorrer desde el primer sprint"],
        ["Usabilidad e innovación", "La transición fue la solución que más destacó el Product Owner"],
        ["Creatividad", "Una identidad completa, alineada con el diferencial"],
      ]} />
    ),
  },
];
