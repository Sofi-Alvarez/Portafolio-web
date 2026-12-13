# Tarjetas

## Componente `Card` (`src/app/components/ds/Card.tsx`)
| Prop | Valores | Uso |
|---|---|---|
| `variant` | `standard` (default), `featured` | `standard`: 16 px (`rounded-card`), `border` y `bg-surface`; lo que se repite en una lista. `featured`: 24 px (`rounded-card-featured`); solo aporta el radio, porque su fondo (degradé de Useberry, colores de las recomendaciones) depende de la pieza |
| `border` (solo `standard`) | `line` (default), `divider`, `strong` | `line`: borde de tarjeta (etapa de Proceso). `divider`: tiras que se agrupan (acordeón de proyectos). `strong`: elementos flotantes (panel de accesibilidad) |
| `as` | etiqueta HTML | `div` por defecto; `article`, `li` según el caso |

Se usa en Proyectos, Proceso, Sobre mí (Useberry), Recomendaciones, el panel de accesibilidad y `/design-system`. Para animar: `motion.create(Card)`.

## Tarjeta de proyecto (acordeón) — `Projects.tsx`
- `<Card border="divider">` (estándar: se repite); en desktop las tarjetas se expanden en horizontal, en mobile en vertical.
- **Barra** de 12 px con `BAR_GRADIENT` (`#014040 → #3D8F86 → #FF8300`): lateral izquierda; arriba en mobile al abrir.
- **Cerrada**: tira (84 px de alto en mobile) con número `text-title-sm font-extrabold` y título vertical `text-body-lg font-semibold`.
- **Abierta**: contenido `md:py-9 md:pl-11 md:pr-9`, dos columnas (texto / captura 4:3 `md:rounded-inner` con `shadow-capture`).
- Apertura `duration-[400ms]` con `ease-[cubic-bezier(0.22,1,0.36,1)]`; hover con 150 ms de retraso.
- A11y: `aria-expanded`, `aria-controls`, contenido cerrado `aria-hidden`; foco `ring-4 ring-brand-orange`.

## Tarjeta de etapa (Proceso) — `Process.tsx`

Los controles de Proceso (nodos del diagrama, filas de etapa, línea de tiempo mobile) son propios del patrón del diagrama y no son componentes del sistema: dependen de la geometría del SVG. El marcador numérico lleva borde de 2 px en mobile y en desktop.

`<Card>` (`border="line"`) con `p-5 sm:px-6`. El borde de la tarjeta y el de la punta usan el token `--line`. Subtítulo `font-normal`, énfasis en `<b className="font-semibold">`. Expande con `grid-template-rows .3s`.

## Tarjeta de artículo (Useberry) — `About.tsx`
- `<Card variant="featured">` con `p-5 md:px-7 md:py-6` (protagonista: pieza única), texto blanco.
- Fondo: degradé radial teal `#0E8484 → #0A7A7A → #025959`; en oscuro naranja `#B05400 → #A34900 → #7A3500` (oscurecido para sostener texto blanco).
- Jerarquía: eyebrow y meta (14 px, blanco) · título `text-lead md:text-title-sm` · botón blanco `text-brand-teal`.

## Tarjeta de recomendación — `Recommendations.tsx`
Carrusel con puntos (`PagerDot`; solo md+) y flechas de 44 px (botón de ícono). Cita en `text-lead`, autor en `font-semibold`, rol en `text-caption text-ink-muted`. Botón secundario "LinkedIn" centrado debajo.

## Reglas comunes
- Una tarjeta = un único destino o acción principal.
- Texto sobre degradé: medir contraste en el punto más claro.
- Radios: dos niveles, ver [forma](../fundamentos/forma-sombra-movimiento.md). Estándar 16 px (lo que se repite), protagonista 24 px (pieza única: Useberry, recomendación).

## Carga de las portadas de proyecto
- Al cargar la home solo se pide la portada del panel abierto. Las de los paneles cerrados se piden cuando hay intención de abrirlos: cursor encima, foco por teclado o apertura (estado `wanted` en `Projects.tsx`). La caja de la imagen mantiene su proporción 4:3, así que no hay saltos de layout.
- Las portadas ya están comprimidas (WebP, calidad ~82): recomprimirlas ahorra menos de 12 KB y con pérdida visible. Una portada nueva se exporta igual y se declara en `PROJECTS`.
