import type { ReactNode } from "react";
import { TONE, ToneIcon, type Tone } from "./tone";

/**
 * Mensaje de estado en línea (bajo un campo o en el cuerpo de una tarjeta).
 * El error usa role="alert"; el resto role="status". Siempre lleva ícono y texto.
 */
export function Alert({ tone, children, className = "" }: { tone: Tone; children: ReactNode; className?: string }) {
  const t = TONE[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex gap-2.5 items-start rounded-inner border px-3 py-2.5 text-caption text-ink ${t.border} ${t.tint} ${className}`.trim()}
    >
      <ToneIcon tone={tone} className={`size-(--size-icon) shrink-0 mt-px ${t.text}`} />
      <span className="min-w-0">{children}</span>
    </div>
  );
}
