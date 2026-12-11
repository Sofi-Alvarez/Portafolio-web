import type { ElementType } from "react";

/**
 * Tarjeta de elección (se activa y se desactiva): ícono en caja de 36 px, título y descripción.
 * `aria-pressed` anuncia el estado; seleccionada lleva borde y fondo naranja.
 * Radio `rounded-inner` (12 px): vive dentro de otra tarjeta, así que lleva menos radio que el contenedor.
 */
export function ChoiceCard({
  label, desc, Icon, selected, onClick,
}: { label: string; desc: string; Icon: ElementType; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex flex-col items-start gap-1 rounded-inner border-2 p-3 text-left transition-colors focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange ${
        selected ? "border-brand-orange bg-brand-orange/10" : "border-line hover:border-action"
      }`}
    >
      <span className="grid place-items-center w-9 h-9 rounded-inner mb-0.5 bg-tint text-link">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <span className="font-semibold text-ink">{label}</span>
      <span className="text-caption font-normal leading-snug text-ink-body">{desc}</span>
    </button>
  );
}
