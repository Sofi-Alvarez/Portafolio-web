# Tokens

Todos viven en `src/styles/theme.css`. Los de color cambian solos con `.dark`; en un componente se usa la utilidad, nunca el valor.

**El design system es solo lo que está en la landing.** Lo que únicamente necesitan los casos de estudio viejos vive aparte, en `src/styles/legacy-casos.css`, y no es parte del sistema (ver abajo).

| Familia | Tokens | Documento |
|---|---|---|
| Tinta | `ink`, `ink-body`, `ink-muted`, `link`, `accent-text`, `accent-lg` | [Color](color.md) |
| Superficies y bordes | `page`, `surface`, `line`, `line-strong`, `divider`, `tint` (fondo de hover) | [Color](color.md) |
| Acción | `action`, `action-hover`, `on-action` | [Color](color.md) |
| Interruptor | `switch-off` | [Color](color.md) |
| Marca | `brand-teal`, `brand-teal-light`, `brand-orange` | [Color](color.md) |
| Tipografía | `text-caption` … `text-display` (8) | [Tipografía](tipografia.md) |
| Radios | `rounded-control`, `rounded-card`, `rounded-card-featured`, `rounded-inner` | [Forma](forma-sombra-movimiento.md) |
| Texto sobre naranja | `text-on-orange` (`#1B0F00`) | [Color](color.md) |
| Sombra | `shadow-raise`, `shadow-lift`, `shadow-float`, `shadow-capture`, `shadow-glow`, `shadow-glow-hover` (+ `md`–`2xl` de Tailwind) | [Forma](forma-sombra-movimiento.md) |
| Utilidades | `hit-44` (área táctil de 44 px), `bg-brand-line` (línea de marca teal → cian → naranja) | [Espacio](espacio-y-layout.md) |
| Movimiento | `ease-standard` | [Forma](forma-sombra-movimiento.md) |

## Qué todavía NO es token
- **Duraciones** (200 / 300 / 400 ms): se usan las utilidades de Tailwind `duration-200/300` y `duration-[400ms]`.
- **Paletas dentro de JavaScript:** `palette()` de Process (incluye el violeta de la IA), estrellas (`skyStars`) y degradés de Useberry y de la barra de proyectos. Reflejan los mismos valores pero están escritos en el código.
- **Escala de espaciado:** se usan las utilidades de Tailwind; no hay tokens propios.
- **Colores con opacidad** (`/10`, `/20`) y algunos hex puntuales (`#F0F7F7`, `#F6F9F9`, `#F3F4F6`, `#020707`, `#FF9A33`) en componentes.

## Alias
`link` es un alias de `action` (mismo valor en claro y oscuro): cambiar uno cambia el otro.

## Legado de los casos de estudio (fuera del sistema)
`src/styles/legacy-casos.css` y `ui/LegacyToolBadge.tsx` contienen lo que solo usan los casos viejos: colores base de shadcn (`background`, `foreground`, `border`, `ring`), los radios heredados `rounded-lg` (10 px) y `rounded-xl` (14 px), el peso 500 en títulos y botones, y `.scrollbar-hide`. **No se usan en componentes nuevos.** Una excepción a tener presente: el `body` todavía toma de ahí su fondo y su color de texto (la landing pinta todas sus secciones, así que solo se nota en el rebote al final del scroll). Al rehacer los casos, `body` debe pasar a `bg-page text-ink`. Cuando se rehagan los casos, se borran ambos archivos y la línea que importa el CSS en `index.css`.
