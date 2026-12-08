# Tarjetas

## Tarjeta de proyecto (acordeón) — `Projects.tsx`
- Contenedor `rounded-3xl`; en desktop las tarjetas se expanden en horizontal, en mobile en vertical.
- **Barra** de 12 px con `BAR_GRADIENT` (`#014040 → #3D8F86 → #FF8300`): lateral izquierda; arriba en mobile al abrir.
- **Cerrada**: tira (84 px de alto en mobile) con número `text-title-sm font-extrabold` y título vertical `text-body-lg font-semibold`.
- **Abierta**: contenido `md:py-9 md:pl-11 md:pr-9`, dos columnas (texto / captura 4:3 `md:rounded-3xl` con sombra `0_24px_50px_-20px`).
- Apertura `duration-[400ms]` con `ease-[cubic-bezier(0.22,1,0.36,1)]`; hover con 150 ms de retraso.
- A11y: `aria-expanded`, `aria-controls`, contenido cerrado `aria-hidden`; foco `ring-4 ring-brand-orange`.

## Tarjeta de etapa (Proceso) — `Process.tsx`
`rounded-[20px] border p-5 sm:px-6`, fondo `#FFFFFF` (oscuro `#101C1C`), línea teal 24 % / cian 30 %. Subtítulo `font-normal`, énfasis en `<b className="font-semibold">`. Expande con `grid-template-rows .3s`.

## Tarjeta de artículo (Useberry) — `About.tsx`
- `rounded-2xl p-5 md:px-7 md:py-6`, texto blanco.
- Fondo: degradé radial teal `#0E8484 → #0A7A7A → #025959`; en oscuro naranja `#B05400 → #A34900 → #7A3500` (oscurecido para sostener texto blanco).
- Jerarquía: eyebrow y meta (14 px, blanco) · título `text-lead md:text-title-sm` · botón blanco `text-brand-teal`.

## Tarjeta de recomendación — `Recommendations.tsx`
Carrusel con puntos (`h-2.5 rounded-full`, área de 24 px) y flechas de 44 px (botón de ícono). Cita en `text-lead`, autor en `font-semibold`, rol en `text-caption text-ink-muted`. Botón secundario "LinkedIn" centrado debajo.

## Reglas comunes
- Una tarjeta = un único destino o acción principal.
- Texto sobre degradé: medir contraste en el punto más claro.
- Radios: ver [forma](../fundamentos/forma-sombra-movimiento.md). Hoy hay 4 radios de tarjeta (`3xl`, `20px`, `2xl`, `xl`): al migrar, elegir uno para tarjetas de contenido.
