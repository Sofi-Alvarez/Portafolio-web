/**
 * Avance de una tarea con fin conocido. Pista y relleno pill de 12 px.
 * Siempre va con el número (o "etapa 3 de 5") al lado: el avance no se dice solo con el relleno.
 */
export function ProgressBar({ value, max = 100, label, className = "" }: { value: number; max?: number; label: string; className?: string }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={`h-3 rounded-control bg-divider overflow-hidden ${className}`.trim()}
    >
      <div className="h-full rounded-control bg-action transition-[width] duration-(--duration-slower) ease-standard motion-reduce:transition-none" style={{ width: `${pct}%` }} />
    </div>
  );
}
