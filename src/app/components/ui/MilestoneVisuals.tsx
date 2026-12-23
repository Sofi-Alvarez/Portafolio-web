/** Lo que abre cada etapa del caso Milestone, sobre sus wireframes. */
import { WireFlow, GoalWire, type Step } from "./WireFlow";
import { Shot } from "./CaseStudyParts";
import inicio from "../../../imports/milestone-inicio-lofi.webp"; // con su barra de navegación
import registrar from "../../../imports/Registrar (B&N Lo-Fi).png";
import metas from "../../../imports/Metas (B&N Lo-Fi).png";
import actividad from "../../../imports/Actividad (B&N Lo-Fi).png";
import perfil from "../../../imports/Perfil (B&N Lo-Fi).png";
import registrarFinal from "../../../imports/milestone-registrar.webp";

/* Alcance: registrar un gasto y verlo anotado. */
const SCOPE: Step[] = [
  { src: metas, tap: [50, 90] },
  { src: registrar, tap: [50, 93] },
  { src: actividad },
];
/* Arquitectura: las cinco secciones desde la barra de navegación. */
const SECTIONS: Step[] = [
  { src: inicio, tap: [50, 90] },
  { src: registrar, tap: [9, 4] },
  { src: metas, tap: [72, 95] },
  { src: actividad, tap: [90, 95] },
  { src: perfil, tap: [9, 94] },
];
/* Testing: el aporte marcaba la meta como lograda; corregido, avanza un 25 %. */
const BUG: Step[] = [
  { node: <GoalWire fill="w-0" />, tap: [50, 85] },
  { node: <GoalWire fill="w-full" done /> },
  { node: <GoalWire fill="w-0" />, tap: [50, 85] },
  { node: <GoalWire fill="w-1/4" /> },
];

export const ScopeVisual = () => <WireFlow steps={SCOPE} label="Recorrido: desde Ahorro se toca el botón más, se registra un gasto y queda en el historial" />;
export const ArchitectureVisual = () => <WireFlow steps={SECTIONS} label="Recorrido por las cinco secciones: Inicio, Registrar, Ahorro, Historial y Perfil" />;
/** Construcción: el wireframe y la pantalla funcionando, quietos y lado a lado. */
export const BuildVisual = () => (
  <div className="flex justify-center gap-4 sm:gap-6">
    {[
      { when: "Antes", src: registrar, alt: "Wireframe de la pantalla Registrar" },
      { when: "Después", src: registrarFinal, alt: "Pantalla final de Registrar" },
    ].map(({ when, src, alt }) => (
      <figure key={when} className="w-1/2 max-w-52">
        <figcaption className="eyebrow mb-3 text-center text-accent-text">{when}</figcaption>
        <Shot src={src} alt={alt} className="w-full aspect-[390/884] object-cover object-top" />
      </figure>
    ))}
  </div>
);
export const GoalBugVisual = () => <WireFlow steps={BUG} label="Con un aporte de 5.000 pesos a una meta de 20.000: antes se marcaba lograda; corregido, muestra 25 por ciento" />;
