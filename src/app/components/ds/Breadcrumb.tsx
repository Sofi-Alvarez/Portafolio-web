import { Link } from "react-router";

/**
 * Dónde estás y cómo volver. Los ítems con `to` son enlaces de 44 px; el último es la página actual
 * (`aria-current="page"`, sin enlace). Separador decorativo.
 */
export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Ruta">
      <ol className="flex flex-wrap items-center gap-1 list-none m-0 p-0">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.label} className="flex items-center gap-1">
              {last || !it.to ? (
                <span aria-current={last ? "page" : undefined} className="px-2 font-semibold text-ink">{it.label}</span>
              ) : (
                <Link
                  to={it.to}
                  className="inline-flex items-center min-h-11 px-2 rounded-inner font-semibold text-ink-body no-underline hover:text-link hover:bg-tint transition-colors focus-visible:outline-(length:--focus-width) focus-visible:outline-offset-(--focus-offset) focus-visible:outline-brand-orange"
                >
                  {it.label}
                </Link>
              )}
              {!last && <span aria-hidden="true" className="text-ink-muted">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
