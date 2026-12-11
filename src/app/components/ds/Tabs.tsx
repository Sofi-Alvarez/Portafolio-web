import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * Pestañas pill: cambian entre vistas del mismo contenido. La activa va en `brand-orange` con `on-orange`.
 * Teclado: izquierda y derecha mueven (con vuelta), Inicio y Fin saltan a los extremos. Solo la pestaña
 * activa entra en el orden de Tab (tabindex móvil); el panel activo se anuncia con `aria-labelledby`.
 */
export function Tabs({ label, items, defaultId }: { label: string; items: { id: string; label: string; content: ReactNode }[]; defaultId?: string }) {
  const uid = useId();
  const [active, setActive] = useState(defaultId ?? items[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const go = (i: number) => {
    const id = items[(i + items.length) % items.length].id;
    setActive(id);
    refs.current[id]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {items.map((it, i) => {
          const on = it.id === active;
          return (
            <button
              key={it.id}
              ref={(el) => { refs.current[it.id] = el; }}
              type="button"
              role="tab"
              id={`${uid}-t-${it.id}`}
              aria-selected={on}
              aria-controls={`${uid}-p-${it.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(it.id)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(i + 1);
                else if (e.key === "ArrowLeft") go(i - 1);
                else if (e.key === "Home") go(0);
                else if (e.key === "End") go(items.length - 1);
                else return;
                e.preventDefault();
              }}
              className={`min-h-11 px-5 rounded-control border-2 font-semibold transition-[color,background-color,border-color] duration-(--duration-fast) focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange ${
                on ? "bg-brand-orange border-brand-orange text-on-orange" : "border-line-strong text-ink-body hover:bg-tint"
              }`}
            >
              {it.label}
            </button>
          );
        })}
      </div>
      {items.map((it) => (
        <div
          key={it.id}
          role="tabpanel"
          id={`${uid}-p-${it.id}`}
          aria-labelledby={`${uid}-t-${it.id}`}
          hidden={it.id !== active}
          className="mt-4 rounded-card border border-line bg-surface px-5 py-4"
        >
          {it.content}
        </div>
      ))}
    </div>
  );
}
