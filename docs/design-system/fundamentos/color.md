# Color

Los tokens cambian solos con la clase `.dark` (variables CSS en `theme.css`). En un componente se usa la utilidad, nunca el hex.

## Texto

| Token (utilidad) | Claro | Oscuro | Uso |
|---|---|---|---|
| `text-ink` | `#0A1313` | `#FFFFFF` | Títulos (h1–h3), números |
| `text-ink-body` | `#364646` | `#DCE6E6` | Párrafos y cuerpo |
| `text-ink-muted` | `#3F5555` | `#B7C8C8` | Secundario: metadatos, pie de tarjeta |
| `text-link` | `#025959` | `#4ECFCF` | Links, etiquetas en teal, íconos de acción |
| `text-accent-text` | `#AD4E00` | `#FF8300` | Naranja en texto **chico** (< 24 px). 4,7:1 sobre `#E8EFEF` |
| `text-accent-lg` | `#D96500` | `#FF8300` | Naranja **solo** en texto de 24 px o más (3,1:1: pasa solo como texto grande) |

## Superficies

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `bg-page` | `#E8EFEF` | `#041010` | Fondo de todas las secciones |
| Hero (degradé) | `#F6F9F9 → #E8EFEF` | `#020707 → #041010` | Solo el hero |
| Tarjeta de etapa (Proceso) | `#FFFFFF` | `#101C1C` | Tarjetas sobre `bg-page` |

## Marca (estáticos, no cambian con el tema)

| Token | Valor | Uso |
|---|---|---|
| `brand-teal` | `#025959` | Fondos de botón primario (claro), tarjeta Useberry, texto sobre blanco |
| `brand-teal-light` | `#4ECFCF` | Botón primario en oscuro, acentos sobre fondo oscuro |
| `brand-orange` | `#FF8300` | Anillo de foco, detalles, estrellas, halos |

Degradé de barra de las tarjetas de proyecto (`BAR_GRADIENT`): `#014040 → #3D8F86 → #FF8300`.
Degradé del separador del footer: `#025959 → #4ECFCF (45%) → #FF8300`.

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
