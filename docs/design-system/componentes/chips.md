# Chips y etiquetas

## Componente `Chip` (`src/app/components/ds/Chip.tsx`)
Chip pill (`rounded-control`) no interactivo. `as` cambia la etiqueta (`span` por defecto; `li` dentro de listas).

| `variant` | Uso | Medidas y estilo |
|---|---|---|
| `tag` | Etiqueta de método de las tarjetas de proyecto | `h-[26px] px-2.5`, `text-caption font-normal text-ink-muted`, `bg-surface`, `border-divider` |
| `tool` | Herramienta o habilidad con ícono (Sobre mí) | `pl-2.5 pr-3.5 py-2 gap-2`, `text-caption font-semibold text-ink`, `bg-surface`, `border-line` |
| `float` | Rótulo flotante de la órbita de Sobre mí | `px-3 py-1.5`, `text-caption font-semibold text-ink`, `bg-surface`, `border-line-strong`, `shadow-md` |

Los tres usan solo tokens: en oscuro cambian con el tema (`#101C1C` de fondo; borde `divider` `#1E3434` en `tag`).

## Eyebrow
Texto, no chip: `text-caption font-semibold uppercase tracking-eyebrow` en `text-link` o `text-accent-text`.

## Reglas
- Mínimo 14 px.
- Los chips **no son interactivos**; si lo fueran, deben medir 44 px de alto y tener foco: en ese caso se usa `Button` o `IconButton`, no `Chip`.
