import type { ReactNode } from "react";

const SIZES = { sm: "w-8 h-8 text-caption", md: "w-11 h-11 text-body", lg: "w-16 h-16 text-lead" } as const;

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/**
 * Persona: foto (con `alt` = nombre) o iniciales sobre `tint`. Siempre círculo.
 * Tamaños: sm 32 px, md 44 px, lg 64 px.
 */
export function Avatar({ name, src, size = "md", className = "" }: { name: string; src?: string; size?: keyof typeof SIZES; className?: string }) {
  const box = `inline-grid place-items-center shrink-0 rounded-control border-2 border-line-strong overflow-hidden font-semibold ${SIZES[size]} ${className}`.trim();
  if (src) return <img src={src} alt={name} className={`${box} object-cover`} />;
  return (
    <span role="img" aria-label={name} className={`${box} bg-tint text-link`}>
      <span aria-hidden="true">{initials(name)}</span>
    </span>
  );
}

/** Grupo superpuesto. Muestra hasta `max` personas y un "+N" con el resto. */
export function AvatarGroup({ people, max = 3, size = "md" }: { people: { name: string; src?: string }[]; max?: number; size?: keyof typeof SIZES }) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  const ring = "border-page bg-surface";
  const items: ReactNode[] = shown.map((p) => <Avatar key={p.name} {...p} size={size} className={`-ml-2.5 first:ml-0 ${ring}`} />);
  return (
    <span role="group" aria-label={`${people.length} personas`} className="inline-flex">
      {items}
      {rest > 0 && (
        <span className={`inline-grid place-items-center shrink-0 rounded-control border-2 font-semibold -ml-2.5 text-link ${ring} ${SIZES[size]}`}>+{rest}</span>
      )}
    </span>
  );
}
