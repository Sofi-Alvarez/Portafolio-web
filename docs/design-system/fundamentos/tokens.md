# Tokens

Todos viven en `src/styles/theme.css`. Los de color cambian solos con `.dark`; en un componente se usa la utilidad, nunca el valor.

**El design system es solo lo que está en la landing.** Lo que únicamente necesitan los casos de estudio viejos vive aparte, en `src/styles/legacy-casos.css`, y no es parte del sistema (ver abajo).

| Familia | Tokens | Documento |
|---|---|---|
| Tinta | `ink`, `ink-body`, `ink-muted`, `link`, `accent-text`, `accent-lg` | [Color](color.md) |
| Estados (fondos) | `bg-success-tint`, `bg-error-tint`, `bg-warning-tint`, `bg-info-tint`: el color de estado al 12 % mezclado con `surface` | [Campos y mensajes](../componentes/campos-y-mensajes.md) |
| Entradas y carga | `animate-(--animate-rise)` (8 px hacia arriba, `duration-base`) y `animate-(--animate-shimmer)` (skeleton); se detienen con movimiento reducido | [Forma](forma-sombra-movimiento.md) |
| Superficies y bordes | `page`, `page-top`, `surface`, `line`, `line-strong`, `divider`, `tint` (fondo de hover) | [Color](color.md) |
| Acción | `action`, `action-hover`, `on-action` | [Color](color.md) |
| Interruptor | `switch-off` | [Color](color.md) |
| Estados | `success`, `error`, `warning` (= `accent-text`), `info` (= `link`) | [Campos y mensajes](../componentes/campos-y-mensajes.md) |
| Campos | `field-border` (contorno, 3:1) | [Campos y mensajes](../componentes/campos-y-mensajes.md) |
| Marca | `brand-teal`, `brand-teal-light`, `brand-orange`, `brand-orange-hover`, `on-brand-hover`, `capture` | [Color](color.md) |
| Tipografía | `text-caption` … `text-display` (8) | [Tipografía](tipografia.md) |
| Radios | `rounded-control`, `rounded-card`, `rounded-card-featured`, `rounded-inner` | [Forma](forma-sombra-movimiento.md) |
| Texto sobre naranja | `text-on-orange` (`#1B0F00`) | [Color](color.md) |
| Sombra | `shadow-raise`, `shadow-lift`, `shadow-float`, `shadow-capture`, `shadow-glow`, `shadow-glow-hover` (+ `md`–`2xl` de Tailwind) | [Forma](forma-sombra-movimiento.md) |
| Utilidades | `hit-44` (área táctil de 44 px), `focus-ring` (foco naranja de 2 px con offset 2), `eyebrow` (etiqueta en mayúsculas), `bg-brand-line` (línea de marca teal → cian → naranja) | [Espacio](espacio-y-layout.md) |
| Movimiento | `ease-standard`, `--duration-fast` / `base` / `slow` / `slower` | [Forma](forma-sombra-movimiento.md) |
| Capas | `--z-content`, `--z-raised`, `--z-guide`, `--z-overlay`, `--z-nav`, `--z-modal`, `--z-popover`, `--z-toast` | [Espacio](espacio-y-layout.md) |
| Tamaños | `--size-target`, `--size-target-lg`, `--size-icon-sm` / `icon` / `icon-lg` | [Espacio](espacio-y-layout.md) |
| Contenedores | `max-w-content`, `max-w-narrow`, `max-w-measure` | [Espacio](espacio-y-layout.md) |
| Letra | `tracking-eyebrow` (0,1 em, etiquetas en mayúsculas), `font-legible` (Atkinson, panel de accesibilidad) | [Tipografía](tipografia.md) |
| Estados | `--opacity-disabled` (0,4), `bg-scrim` (velo del menú móvil y de los diálogos), `--focus-width` y `--focus-offset` (2 px) | [Accesibilidad](accesibilidad.md) |

## Qué todavía NO es token
- **Paletas dentro de JavaScript:** `palette()` de Process lee del tema tinta, texto, teal, naranja de texto y fondo; le quedan escritos a mano el violeta de la IA, los haces y los planetas. También siguen escritos en el código las estrellas (`skyStars`) y los degradés de Useberry y de la barra de proyectos.
- **Escala de espaciado:** se usan las utilidades de Tailwind; no hay tokens propios.
- **Colores con opacidad** (`/10`, `/20`) y unos pocos hex puntuales dentro de degradés y de la paleta de Proceso.

## Alias
`link` es un alias de `action` (mismo valor en claro y oscuro): cambiar uno cambia el otro.

## Legado de los casos de estudio (fuera del sistema)
`src/styles/legacy-casos.css` y `ui/LegacyToolBadge.tsx` contienen lo que solo usan los casos viejos: colores base de shadcn (`background`, `foreground`, `border`, `ring`), los radios heredados `rounded-lg` (10 px) y `rounded-xl` (14 px), el peso 500 en títulos y botones, y `.scrollbar-hide`. **No se usan en componentes nuevos.** Una excepción a tener presente: el `body` todavía toma de ahí su fondo y su color de texto (la landing pinta todas sus secciones, así que solo se nota en el rebote al final del scroll). Al rehacer los casos, `body` debe pasar a `bg-page text-ink`. Cuando se rehagan los casos, se borran ambos archivos y la línea que importa el CSS en `index.css`.
