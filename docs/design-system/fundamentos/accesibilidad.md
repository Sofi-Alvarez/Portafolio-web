# Accesibilidad

Objetivo: **WCAG 2.2 AA**. Todo lo de abajo ya está implementado en la landing y es requisito para los casos de estudio.

## Contraste
Ver [color](color.md). Texto 4,5:1 · texto grande y componentes de interfaz 3:1.

## Estados
- **Deshabilitado:** `disabled:opacity-(--opacity-disabled)` (0,4) más `disabled:pointer-events-none`.
- **Velo** detrás de un menú o diálogo: `bg-scrim`, con `z-(--z-overlay)`.

## Foco
- Global: `:focus-visible` con `--focus-width` (2 px) y `--focus-offset` (2 px), color `--action` (teal en claro, cian en oscuro).
- Componentes con fondo propio (tarjetas, botones sobre degradé): contorno naranja con la utilidad `focus-ring` (`focus-visible:outline-brand-orange` en los botones por variante) / `ring-4 ring-brand-orange`.
- Nunca `outline: none` sin reemplazo.
- Al navegar a una sección con el menú, el foco se mueve a la sección (`tabindex=-1` + `focus({preventScroll:true})`).

## Teclado
- Orden de tab = orden visual.
- Acordeón de proyectos: botón por tarjeta, `aria-expanded` y `aria-controls`; el contenido cerrado lleva `aria-hidden`.
- Interruptores del panel: `role="switch"` con `aria-checked`.

## Movimiento
Control único "Pausar animaciones", último interruptor de Ajustes en el panel de accesibilidad; respeta además `prefers-reduced-motion`. No hay botones de pausa sueltos dentro de las secciones.

## Targets
Área clickeable mínima de 44 × 44 px (48 recomendado en mobile para acciones primarias). Detalle y la clase `hit-44` en [espacio y layout](espacio-y-layout.md).

## Semántica
- `nav aria-label="Principal"`.
- Un `h1`; `h2` por sección; `h3` por tarjeta.
- Decoración (`StarTrekBackground`, nebulosas, halos): `aria-hidden` y sin foco.
- Imágenes: la foto de Sofía lleva `alt`. Las portadas de los proyectos llevan `alt=""` porque el enlace de la tarjeta ya nombra el proyecto; si una imagen aporta información que el texto no da, lleva `alt`.

## Panel de accesibilidad
Ícono `UniversalAccessIcon` (figura universal). Ver [panel](../componentes/panel-accesibilidad.md).

## Cómo se verifica
1. Auditoría con Playwright sobre `/` (colores, tamaños y pesos computados) en claro y oscuro, mobile y desktop.
2. Recorrido solo con teclado.
3. Medición de contraste con el color efectivo (incluyendo degradés).
4. Prueba con `prefers-reduced-motion: reduce`.
