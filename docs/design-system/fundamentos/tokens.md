# Tokens

Todos viven en `src/styles/theme.css`. Los de color cambian solos con `.dark`; en un componente se usa la utilidad, nunca el valor.

| Familia | Tokens | Documento |
|---|---|---|
| Tinta | `ink`, `ink-body`, `ink-muted`, `link`, `accent-text`, `accent-lg` | [Color](color.md) |
| Superficies y bordes | `page`, `surface`, `line`, `line-strong`, `divider` | [Color](color.md) |
| Acción | `action`, `action-hover`, `on-action` | [Color](color.md) |
| Interruptor | `switch-off` | [Color](color.md) |
| Marca | `brand-teal`, `brand-teal-light`, `brand-orange` | [Color](color.md) |
| Tipografía | `text-caption` … `text-display` (8) | [Tipografía](tipografia.md) |
| Radios | `rounded-control`, `rounded-card`, `rounded-card-featured`, `rounded-inner` | [Forma](forma-sombra-movimiento.md) |
| Texto sobre naranja | `text-on-orange` (`#1B0F00`) | [Color](color.md) |
| Sombra | `shadow-raise`, `shadow-lift`, `shadow-float`, `shadow-capture`, `shadow-glow`, `shadow-glow-hover` (+ `md`–`2xl` de Tailwind) | [Forma](forma-sombra-movimiento.md) |
| Utilidades | `hit-44` (área táctil de 44 px) | [Espacio](espacio-y-layout.md) |
| Movimiento | `ease-standard` | [Forma](forma-sombra-movimiento.md) |

## Qué todavía NO es token
- **Duraciones** (200 / 300 / 400 ms): se usan las utilidades de Tailwind `duration-200/300` y `duration-[400ms]`.
- **Paletas dentro de JavaScript:** `palette()` de Process (incluye el violeta de la IA), estrellas (`skyStars`) y degradés de Useberry y de la barra de proyectos. Reflejan los mismos valores pero están escritos en el código.
- **Escala de espaciado:** se usan las utilidades de Tailwind; no hay tokens propios.
- **Colores con opacidad** (`/10`, `/20`) y algunos hex puntuales (`#F0F7F7`, `#F6F9F9`) en componentes.
- **Capa base de `theme.css`:** peso 500 en h1–h4, label y button (se limpia con la migración de casos de estudio).
