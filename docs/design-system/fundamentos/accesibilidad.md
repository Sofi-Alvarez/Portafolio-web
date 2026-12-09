# Accesibilidad

Objetivo: **WCAG 2.2 AA**. Todo lo de abajo ya está implementado en la landing y es requisito para los casos de estudio.

## Contraste
Ver [color](color.md). Texto 4,5:1 · texto grande y componentes de interfaz 3:1.

## Foco
- Global: `:focus-visible { outline: 2px solid #025959 }` (oscuro `#4ECFCF`).
- Componentes con fondo propio (tarjetas, botones sobre degradé): anillo naranja `focus-visible:outline-brand-orange` / `ring-4 ring-brand-orange`.
- Nunca `outline: none` sin reemplazo.
- Al navegar a una sección con el menú, el foco se mueve a la sección (`tabindex=-1` + `focus({preventScroll:true})`).

## Teclado
- Orden de tab = orden visual.
- Acordeón de proyectos: botón por tarjeta, `aria-expanded` y `aria-controls`; el contenido cerrado lleva `aria-hidden`.
- Interruptores del panel: `role="switch"` con `aria-checked`.

## Movimiento
Control único "Pausar animaciones", último interruptor de Ajustes en el panel de accesibilidad; respeta además `prefers-reduced-motion`. No hay botones de pausa sueltos dentro de las secciones.

## Targets
Mínimo 44 × 44 px.

## Semántica
- `nav aria-label="Principal"`.
- Un `h1`; `h2` por sección; `h3` por tarjeta.
- Decoración (`StarTrekBackground`, nebulosas, halos): `aria-hidden` y sin foco.
- Imágenes informativas con `alt`; las decorativas con `alt=""`.

## Panel de accesibilidad
Ícono `UniversalAccessIcon` (figura universal). Ver [panel](../componentes/panel-accesibilidad.md).

## Cómo se verifica
1. Auditoría con Playwright sobre `/` (colores, tamaños y pesos computados) en claro y oscuro, mobile y desktop.
2. Recorrido solo con teclado.
3. Medición de contraste con el color efectivo (incluyendo degradés).
4. Prueba con `prefers-reduced-motion: reduce`.
