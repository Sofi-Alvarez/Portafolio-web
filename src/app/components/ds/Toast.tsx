import { createContext, useCallback, useContext, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "./IconButton";
import { TONE, ToneIcon, type Tone } from "./tone";

type Item = { id: number; tone: Tone; message: string };
const Ctx = createContext<(message: string, tone?: Tone) => void>(() => {});

/** `const toast = useToast(); toast("Cambios guardados"); toast("No se pudo guardar", "error")`. */
export const useToast = () => useContext(Ctx);

/**
 * Avisos breves que se van solos a los 5 s (se pausan con el mouse encima, y tienen botón de cerrar).
 * Tarjeta de 16 px con franja izquierda de 4 px del color del estado e ícono. Los errores se anuncian
 * con `role="alert"`, el resto con `status`. Un error nunca es el único aviso: también va en el campo.
 * Capa `z-toast`. Se pone una sola vez, arriba de la app.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const timers = useRef<Record<number, number>>({});
  const n = useRef(0);
  const remove = useCallback((id: number) => { clearTimeout(timers.current[id]); setItems((l) => l.filter((x) => x.id !== id)); }, []);
  const arm = useCallback((id: number) => { timers.current[id] = window.setTimeout(() => remove(id), 5000); }, [remove]);
  const push = useCallback((message: string, tone: Tone = "success") => {
    const id = ++n.current;
    setItems((l) => [...l, { id, tone, message }]);
    arm(id);
  }, [arm]);
  return (
    <Ctx.Provider value={push}>
      {children}
      {createPortal(
        <div className="fixed inset-x-4 bottom-4 z-(--z-toast) flex flex-col items-end gap-2 pointer-events-none sm:left-auto sm:max-w-sm">
          {items.map((t) => (
            <div
              key={t.id}
              role={t.tone === "error" ? "alert" : "status"}
              onMouseEnter={() => clearTimeout(timers.current[t.id])}
              onMouseLeave={() => arm(t.id)}
              className={`pointer-events-auto flex w-full items-center gap-3 rounded-card border border-line-strong border-l-4 bg-surface py-2 pl-4 pr-2 shadow-raise animate-(--animate-rise) motion-reduce:animate-none ${TONE[t.tone].strip}`}
            >
              <ToneIcon tone={t.tone} className={`size-(--size-icon) shrink-0 ${TONE[t.tone].text}`} />
              <span className="min-w-0 flex-1 font-semibold text-ink">{t.message}</span>
              <IconButton label="Cerrar aviso" size="sm" onClick={() => remove(t.id)}>
                <X className="size-(--size-icon-sm)" aria-hidden="true" />
              </IconButton>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </Ctx.Provider>
  );
}
