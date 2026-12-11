import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "./IconButton";
import { useFocusTrap } from "./useFocusTrap";

/**
 * Diálogo modal. Es una pieza única, así que lleva el radio protagonista (24 px), borde `line-strong` y
 * sombra `float`, sobre un velo `scrim` en la capa `z-modal`. Ancho máximo 26 rem.
 * Teclado: el foco entra al abrir, Tab queda dentro, Esc o el velo cierran y el foco vuelve al control que lo abrió.
 * Mientras está abierto la página de atrás no se desplaza. `title` es obligatorio (nombre accesible).
 */
export function Modal({
  open, onClose, title, children, footer,
}: { open: boolean; onClose: () => void; title: string; children?: ReactNode; footer?: ReactNode }) {
  const titleId = useId();
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      opener.current?.focus();
    };
  }, [open]);

  useFocusTrap(box, open, onClose);

  if (!open) return null;
  return createPortal(
    <div
      className="fixed inset-0 z-(--z-modal) grid place-items-center bg-scrim p-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative grid w-full max-w-104 gap-4 rounded-card-featured border border-line-strong bg-surface p-6 shadow-float animate-(--animate-rise) motion-reduce:animate-none"
      >
        <IconButton label="Cerrar" onClick={onClose} className="absolute top-3 right-3">
          <X className="size-(--size-icon)" aria-hidden="true" />
        </IconButton>
        <h2 id={titleId} className="m-0 pr-10 text-title-sm font-extrabold leading-tight text-ink">{title}</h2>
        {children && <div className="text-body text-ink-body">{children}</div>}
        {footer && <div className="flex flex-wrap justify-end gap-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
