# Color

Los tokens cambian solos con la clase `.dark` (variables CSS en `theme.css`). En un componente se usa la utilidad, nunca el hex.

## Texto

| Token (utilidad) | Claro | Oscuro | Uso |
|---|---|---|---|
| `text-ink` | `#0A1313` | `#FFFFFF` | Títulos (h1–h3), números |
| `text-ink-body` | `#364646` | `#DCE6E6` | Párrafos y cuerpo |
| `text-ink-muted` | `#3F5555` | `#B7C8C8` | Secundario: metadatos, pie de tarjeta |
| `text-link` | `#025959` | `#4ECFCF` | Links, etiquetas en teal, íconos de acción (alias de `action`) |
| `bg-tint` | `rgba(2,89,89,.10)` | `rgba(255,255,255,.10)` | Fondo al pasar el mouse sobre botones y filas sin relleno |
| `text-accent-text` | `#AD4E00` | `#FF8300` | Naranja en texto **chico** (< 24 px). 4,7:1 sobre `#E8EFEF` |
| `text-accent-lg` | `#D96500` | `#FF8300` | Naranja **solo** en texto de 24 px o más (3,1:1: pasa solo como texto grande) |

## Superficies, bordes y acción

| Token (utilidad) | Claro | Oscuro | Uso |
|---|---|---|---|
| `bg-page` | `#E8EFEF` | `#041010` | Fondo de todas las secciones y de la navbar con scroll |
| `bg-surface` | `#FFFFFF` | `#101C1C` | Tarjetas y paneles sobre `bg-page` |
| `border-line` | `rgba(2,89,89,.24)` | `rgba(78,207,207,.30)` | Borde de tarjetas, chips y paneles |
| `border-line-strong` | `rgba(2,89,89,.35)` | `rgba(78,207,207,.40)` | Borde de elementos flotantes (etiquetas de órbita, panel de accesibilidad) |
| `border-divider` | `#E5E7EB` | `#1E3434` | Separador interno de una tarjeta |
| `bg-action` / `border-action` | `#025959` | `#4ECFCF` | Botón primario |
| `hover:bg-action-hover` | `#014040` | `#7FDDDD` | Hover del botón primario y de links de acción |
| `text-on-action` | `#FFFFFF` | `#0A1313` | Texto sobre el botón primario |
| `border-switch-off` / `bg-switch-off` | `#4D6060` | `#A9BDBD` | Interruptor apagado (borde y perilla) |

Hero (degradé de fondo): de `page-top` (`#F6F9F9` claro / `#020707` oscuro) a `page`. `page-top` también es la base de los botones translúcidos del hero (`bg-page-top/20`).

Tokens de marca con un solo uso: `brand-orange-hover` (`#FF9A33`, hover del botón circular de "Ver caso"), `on-brand-hover` (`#F0F7F7`, hover del botón blanco de Useberry) y `capture` (`#F3F4F6`, fondo detrás de las capturas de proyecto).

## Marca (estáticos, no cambian con el tema)

| Token | Valor | Uso |
|---|---|---|
| `brand-teal` | `#025959` | Fondos de botón primario (claro), tarjeta Useberry, texto sobre blanco |
| `brand-teal-light` | `#4ECFCF` | Botón primario en oscuro, acentos sobre fondo oscuro |
| `brand-orange` | `#FF8300` | Anillo de foco, detalles, estrellas, halos |

`#014040` (hover del botón primario en claro) también es el primer color de la barra de las tarjetas de proyecto. Degradé de barra (`BAR_GRADIENT`): `#014040 → #3D8F86 → #FF8300`.
Degradé del separador del footer: `#025959 → #4ECFCF (45%) → #FF8300`.

## Temas por caso de estudio

Cada caso puede redefinir su color principal con el de la identidad del producto, con una clase en su `<main>` (hoy `.case-milestone`, en `theme.css`). Cambian los tokens de acción, fondos, bordes y tinta; se mantienen tipografía, componentes, naranja de acento, navbar y footer.

| Token | Claro | Oscuro |
|---|---|---|
| `action` / `link` | `#4A4E78` | `#B4B8E8` |
| `page` | `#ECEDF4` | `#0A0B12` |
| `alt` (fondo alternado) | `#F8F8FB` | `#10121E` |
| `band` (sección destacada, texto blanco) | `#4A4E78` | `#2E3150` |
| `surface` | `#FFFFFF` | `#16182A` |

Ritmo: `page` y `alt` se alternan; `band` queda para lo más importante (resultados, decisiones y contacto). Un tema nuevo tiene que medir contraste en claro y oscuro.

## Reglas de contraste

- Texto normal: **4,5:1** mínimo. Texto grande (≥ 24 px, o ≥ 18,66 px en negrita): **3:1**.
- `#025959` sobre `#041010` da **2,37:1** y **no se usa** como texto en oscuro: en oscuro el teal es `#4ECFCF`.
- El naranja de texto chico en claro es `#AD4E00` (4,66:1). `#B85200` (4,25:1) se descartó por no llegar a AA.
- Nunca texto de color sobre el degradé de marca sin medir: el degradé de Useberry se oscureció justamente para sostener texto blanco.
- Los **íconos y bordes** de interfaz necesitan 3:1 contra el fondo.

## Do / Don't

- ✅ `text-ink-body` para párrafos · ❌ `text-gray-600`
- ✅ `text-link` para un link · ❌ `text-teal-700` o `#025959` pegado
- ✅ `text-accent-lg` en el "UX/UI" del título (72 px) · ❌ en un párrafo de 16 px

## Los dos naranjas de texto: cuál usar

| | `text-accent-text` | `text-accent-lg` |
|---|---|---|
| Tamaño | Menos de 24 px | 24 px o más |
| Contraste en claro | 4,7:1 (AA) | 3,1:1 (AA solo para texto grande) |
| Dónde se usa hoy | Etiqueta de etapa en Proceso (14 px, semibold). En el código sale de la paleta de `Process.tsx` (`orangeInk`), que tiene el mismo valor | "UX/UI" del título principal (72 px) |
| En oscuro | `#FF8300` | `#FF8300` (los dos coinciden) |

Regla: si el texto mide menos de 24 px, siempre `accent-text`. `accent-lg` nunca en cuerpo ni etiquetas.

Texto oscuro **sobre** fondo naranja de marca: un solo token, `text-on-orange` (`#1B0F00`, igual en claro y oscuro). Da **7,62:1** sobre `#FF8300` y 8,9:1 sobre el hover `#FF9A33`. Se usa en el botón circular de "Ver caso", la pestaña activa de Proceso (`var(--color-on-orange)`) y el botón activo del panel de accesibilidad. El botón primario del hero no lleva naranja: usa `bg-action text-on-action`.

## Estados

`success` y `error` son los únicos colores nuevos del sistema; `warning` e `info` reutilizan `accent-text` y `link`. Valores, contrastes y uso en [Campos y mensajes](../componentes/campos-y-mensajes.md).
