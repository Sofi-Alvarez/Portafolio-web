import { ToolGlyph } from "./ToolGlyph";

/* LEGADO de los casos de estudio (no es parte del design system): usa radios,
   pesos y sombras fuera del sistema. Borrar junto con legacy-casos.css al rehacer los casos. */
/** Ficha de herramienta con logo + nombre visible (usada en los case studies). */
export function ToolBadge({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 cursor-default select-none">
      <div className="w-14 h-14 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700/90 flex items-center justify-center">
        <ToolGlyph name={label} className="w-7 h-7" />
      </div>
      <span className="text-xs font-medium text-center text-gray-600 dark:text-gray-300">{label}</span>
    </div>
  );
}
