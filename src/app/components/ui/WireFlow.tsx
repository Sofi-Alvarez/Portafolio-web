/**
 * Recorridos cortos sobre los wireframes: se ve dónde se toca y a qué pantalla lleva.
 * Se detienen fuera de vista, con «Pausar animaciones» (o el sistema) y con el botón de pausa.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "motion/react";
import { Check, Pause, Play } from "lucide-react";
import { useA11y } from "../../contexts/AccessibilityContext";

export type Step = {
  src?: string;
  /** Contenido dibujado, cuando no hay captura. */
  node?: ReactNode;
  /** Dónde se toca para pasar al siguiente, en % de la pantalla. */
  tap?: [number, number];
  /** La pantalla entra barriendo por encima de la anterior. */
  wipe?: boolean;
};

const HOLD = 1500; // cada pantalla quieta
const PRESS = 600; // el toque antes de cambiar

export function WireFlow({ steps, label }: { steps: Step[]; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.5 });
  const { reduceMotion } = useA11y();
  const [choice, setChoice] = useState<boolean | null>(null); // null: manda la preferencia
  const [i, setI] = useState(0);
  const [pressing, setPressing] = useState(false);
  const playing = choice ?? !reduceMotion;

  useEffect(() => {
    if (!playing || !inView) return;
    const press = steps[i].tap ? window.setTimeout(() => setPressing(true), HOLD) : undefined;
    const next = window.setTimeout(() => { setPressing(false); setI((i + 1) % steps.length); }, HOLD + PRESS);
    return () => { clearTimeout(press); clearTimeout(next); setPressing(false); };
  }, [i, playing, inView, steps]);

  const tap = steps[i].tap;
  return (
    <div ref={box} className="flex flex-col items-center gap-4">
      <div role="img" aria-label={label}
        className="relative w-52 sm:w-56 aspect-[390/884] overflow-hidden rounded-card-featured border border-line-strong bg-white shadow-capture">
        {steps.map((s, n) => {
          // la anterior queda debajo mientras la nueva barre, para que se vea la comparación
          const under = steps[i].wipe && n === (i - 1 + steps.length) % steps.length;
          return (
            <div key={n} aria-hidden="true"
              className={`absolute inset-0 bg-white ${s.wipe && !reduceMotion ? "transition-[clip-path] duration-1000" : "transition-opacity duration-300"} ${under ? "opacity-100" : n === i ? "z-10 opacity-100" : "opacity-0"}`}
              style={s.wipe ? { clipPath: n === i || under ? "inset(0 0 0 0)" : "inset(0 100% 0 0)" } : undefined}>
              {s.src ? <img src={s.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" /> : s.node}
            </div>
          );
        })}
        {tap && (
          <span aria-hidden="true" style={{ left: `${tap[0]}%`, top: `${tap[1]}%` }}
            className={`pointer-events-none absolute z-20 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#E8833A] shadow-md transition-all duration-500 ${pressing ? "scale-100 opacity-80" : "scale-[2] opacity-0"}`} />
        )}
      </div>
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => setChoice(!playing)} aria-label={playing ? "Pausar recorrido" : "Reproducir recorrido"}
          className="mr-2 grid size-9 place-items-center rounded-full border border-line-strong bg-surface text-ink">
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
        {steps.map((_, n) => (
          <button key={n} type="button" aria-label={`Pantalla ${n + 1} de ${steps.length}`} aria-current={n === i}
            onClick={() => { setChoice(false); setI(n); }} className="grid size-6 place-items-center">
            <span className={`block h-2 rounded-full transition-all ${n === i ? "w-5 bg-action" : "w-2 bg-line-strong"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Wireframe de una meta de $20.000, con el mismo trazo que los lo-fi. */
export function GoalWire({ done, fill }: { done?: boolean; fill: "w-0" | "w-1/4" | "w-full" }) {
  return (
    <div className="flex h-full flex-col gap-3 bg-white p-4 text-black">
      <div className="mx-auto h-2 w-16 rounded bg-black" />
      <div className="mt-6 border-2 border-black p-3">
        <div className="h-2 w-20 bg-black/30" />
        <p className="mt-2 text-xl font-extrabold">$20.000</p>
        <div className="mt-4 h-3 border border-black">
          <div className={`h-full bg-black ${fill}`} />
        </div>
        <p className="mt-2 text-right text-xs font-bold">{fill === "w-full" ? "%100" : fill === "w-1/4" ? "%25" : "%0"}</p>
      </div>
      <div className="grid h-20 place-items-center">
        {done && (
          <span className="grid size-16 place-items-center rounded-full bg-[#B3261E] text-white"><Check className="size-10" strokeWidth={3} /></span>
        )}
      </div>
      {[0, 1].map((n) => (
        <div key={n} className="flex items-center gap-2 border border-black/30 p-2">
          <span className="size-7 border border-black/40" />
          <span className="h-2 w-16 bg-black/30" />
          <span className="ml-auto h-2 w-10 bg-black/30" />
        </div>
      ))}
      <div className="mt-auto border-2 border-dashed border-black/40 py-3 text-center text-sm font-bold">+ $5.000</div>
      <div className="flex items-center justify-between border-t border-black/30 pt-3">
        {[0, 1, 2, 3, 4].map((n) => <span key={n} className={`border border-black/50 ${n === 2 ? "size-8 bg-black" : "size-5"}`} />)}
      </div>
    </div>
  );
}
