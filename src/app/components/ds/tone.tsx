/** Tonos de estado compartidos por Alert, Badge y Toast. Todos salen de tokens del tema. */
export type Tone = "success" | "error" | "warning" | "info";

export const TONE: Record<Tone, { text: string; tint: string; border: string; strip: string; var: string }> = {
  success: { text: "text-success", tint: "bg-success-tint", border: "border-success/55", strip: "border-l-success", var: "var(--success)" },
  error: { text: "text-error", tint: "bg-error-tint", border: "border-error/55", strip: "border-l-error", var: "var(--error)" },
  warning: { text: "text-warning", tint: "bg-warning-tint", border: "border-warning/55", strip: "border-l-warning", var: "var(--warning)" },
  info: { text: "text-info", tint: "bg-info-tint", border: "border-info/55", strip: "border-l-info", var: "var(--info)" },
};

/** Ícono del estado (24 × 24, trazo): el estado nunca se dice solo con color. */
export function ToneIcon({ tone, className = "size-(--size-icon) shrink-0" }: { tone: Tone; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {tone === "success" && (<><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16 9.5" /></>)}
      {tone === "error" && (<><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.3v.2" /></>)}
      {tone === "warning" && (<><path d="M12 4 3.5 19h17L12 4Z" /><path d="M12 10v4M12 16.8v.2" /></>)}
      {tone === "info" && (<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.8v.2" /></>)}
    </svg>
  );
}
