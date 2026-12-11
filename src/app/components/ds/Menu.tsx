import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";

export type MenuItem = { label: string; onSelect: () => void; danger?: boolean } | { separator: true };

/**
 * Menú desplegable de acciones. Botón `secondary` que abre una lista de 16 px con sombra `float`.
 * Teclado: Enter, Espacio o flecha abajo abren y llevan el foco al primer ítem; flechas, Inicio y Fin
 * mueven; Esc cierra y devuelve el foco al botón; Tab cierra. Clic afuera cierra.
 * Los ítems miden 44 px; el ítem destructivo va en `error`.
 */
export function Menu({ label, items }: { label: string; items: MenuItem[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const ents = () => Array.from(list.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  useEffect(() => {
    if (!open) return;
    ents()[0]?.focus();
    const onDown = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const close = (refocus = true) => { setOpen(false); if (refocus) btn.current?.focus(); };
  const move = (to: number) => { const l = ents(); l[(to + l.length) % l.length]?.focus(); };

  return (
    <div ref={wrap} className="relative inline-block">
      <Button
        ref={btn}
        variant="secondary"
        size="md"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); } }}
      >
        {label}
      </Button>
      {open && (
        <div
          ref={list}
          id={id}
          role="menu"
          aria-label={label}
          onKeyDown={(e) => {
            const l = ents(); const i = l.indexOf(document.activeElement as HTMLElement);
            if (e.key === "ArrowDown") move(i + 1);
            else if (e.key === "ArrowUp") move(i - 1);
            else if (e.key === "Home") move(0);
            else if (e.key === "End") move(l.length - 1);
            else if (e.key === "Escape") close();
            else if (e.key === "Tab") close(false);
            else return;
            e.preventDefault();
          }}
          className="absolute left-0 top-[calc(100%+8px)] z-(--z-popover) min-w-60 rounded-card border border-line-strong bg-surface p-2 shadow-float"
        >
          {items.map((it, i) =>
            "separator" in it ? (
              <hr key={`s${i}`} role="separator" className="my-1 border-0 border-t border-divider" />
            ) : (
              <button
                key={it.label}
                type="button"
                role="menuitem"
                tabIndex={-1}
                onClick={() => { close(); it.onSelect(); }}
                className={`flex w-full min-h-11 items-center rounded-inner px-3 text-left font-semibold transition-colors duration-(--duration-fast) hover:bg-tint focus-visible:bg-tint focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange ${it.danger ? "text-error" : "text-ink-body hover:text-ink"}`}
              >
                {it.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}
