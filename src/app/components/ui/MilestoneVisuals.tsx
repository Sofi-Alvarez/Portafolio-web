/**
 * Gráficos que abren cada etapa del caso Milestone: cada uno muestra lo que afirma su título.
 * Van en HTML (nítidos en cualquier tamaño y con modo oscuro), sin zoom.
 */
import { ArrowDown, Check, X } from "lucide-react";

const BOX = "rounded-card border bg-surface px-4 py-3 text-body";

/** Alcance: lo que la app hace y lo que quedó afuera. */
export function ScopeVisual() {
  const groups = [
    { title: "Hace", Icon: Check, tone: "text-success", items: ["Registrar gastos e ingresos", "Seguir metas de ahorro", "Dar tips en el momento"], muted: false },
    { title: "No hace", Icon: X, tone: "text-error", items: ["Conectarse al banco", "Reportes históricos extensos", "Cuentas familiares", "Login social o 2FA"], muted: true },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {groups.map(({ title, Icon, tone, items, muted }) => (
        <div key={title} className={`${BOX} p-5 ${muted ? "border-dashed border-line-strong" : "border-line"}`}>
          <p className={`eyebrow mb-3 ${tone}`}>{title}</p>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item} className={`flex gap-2 leading-snug ${muted ? "text-ink-muted" : "font-semibold text-ink"}`}>
                <Icon aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${tone}`} />{item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Arquitectura: del primer mapa (card sorting) a las secciones finales. */
export function ArchitectureVisual() {
  return (
    <div>
      <p className="eyebrow text-ink-muted mb-2">Primer mapa</p>
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {["Inicio", "Registros", "Ahorro", "Aprender", "Perfil", "Configuración"].map((name) => (
          <li key={name} className={`rounded-card border px-2 py-2 text-center text-caption ${
            name === "Aprender" ? "border-dashed border-error/55 bg-error-tint text-error line-through" : "border-line bg-surface text-ink-body"}`}>
            {name}
          </li>
        ))}
      </ul>
      <ArrowDown aria-hidden="true" className="mx-auto my-3 size-6 text-ink-muted" />
      <p className="eyebrow text-accent-text mb-2">En los wireframes</p>
      <ul className="flex flex-wrap gap-1.5">
        {["Home", "Ahorro", "Registrar", "Historial", "Perfil"].map((name) => (
          <li key={name} className="flex-auto rounded-card bg-action px-3 py-3 text-center text-caption font-semibold text-on-action">{name}</li>
        ))}
      </ul>
    </div>
  );
}

/** Construcción: quién hizo cada paso. */
export function BuildVisual() {
  const steps = [
    { who: "Yo", what: "Diseño de cada pantalla en Figma", mine: true },
    { who: "Yo", what: "Especificación escrita", mine: true },
    { who: "Claude Code", what: "Implementación", mine: false },
    { who: "Producto", what: "App en Flutter y Firebase", mine: false },
  ];
  return (
    <ol className="space-y-2">
      {steps.map(({ who, what, mine }, i) => (
        <li key={what}>
          {i > 0 && <ArrowDown aria-hidden="true" className="mx-auto mb-2 size-4 text-ink-muted" />}
          <div className={`${BOX} flex items-center gap-4 ${mine ? "border-line-strong" : "border-line"}`}>
            <span className={`w-24 shrink-0 eyebrow ${mine ? "text-accent-text" : "text-ink-muted"}`}>{who}</span>
            <span className={mine ? "font-semibold text-ink" : "text-ink-body"}>{what}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Testing: el mismo aporte, antes y después de la corrección. */
export function GoalBugVisual() {
  const states = [
    { when: "Antes", state: "Lograda", width: "w-full", bar: "bg-error", tone: "text-error", box: "border-error/55" },
    { when: "Después", state: "25 % · en progreso", width: "w-1/4", bar: "bg-success", tone: "text-success", box: "border-line-strong" },
  ];
  return (
    <div className="space-y-3">
      <p className="text-body text-ink-body">Meta de <b className="text-ink">$20.000</b>, primer aporte de <b className="text-ink">$5.000</b></p>
      {states.map(({ when, state, width, bar, tone, box }) => (
        <div key={when} className={`${BOX} p-5 ${box}`}>
          <p className="flex justify-between gap-3 mb-3">
            <span className="eyebrow text-ink-muted">{when}</span>
            <span className={`font-semibold ${tone}`}>{state}</span>
          </p>
          <div aria-hidden="true" className="h-3 rounded-full bg-tint overflow-hidden">
            <div className={`h-full rounded-full ${width} ${bar}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
