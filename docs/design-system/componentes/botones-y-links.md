# Botones y links

## Primario (relleno)
| | Claro | Oscuro |
|---|---|---|
| Clases | `bg-action text-on-action hover:bg-action-hover` | (mismas; el token cambia con el tema) |
| Fondo | `#025959` | `#4ECFCF` |
| Texto | `#FFFFFF` | `#0A1313` |
| Hover | `#014040` | `#7FDDDD` |

Hero (pill): `inline-flex items-center justify-center rounded-control px-5 py-3.5 text-body sm:px-8 sm:py-4 sm:text-body-lg font-semibold whitespace-nowrap transition-colors`
El hero usa el **mismo primario** que el resto (`bg-action text-on-action hover:bg-action-hover`), más `shadow-glow` y `hover:shadow-glow-hover`. Foco: `focus:ring-2 ring-brand-orange ring-offset-2`.

## Secundario (contorno)
`rounded-control border-2 px-5 py-3.5 text-body sm:px-8 sm:py-4 sm:text-body-lg font-semibold text-link`, borde `border-action`, hover `hover:bg-action/10`. En el hero lleva velo `bg-page-top/20` para sostener contraste sobre las estrellas.

## Sobre fondo de marca (Useberry)
Botón blanco: `bg-white text-brand-teal hover:bg-on-brand-hover rounded-control px-5 py-3 font-semibold`, foco blanco. Es el único caso de texto `#025959` sobre superficie clara estática.

## Botón de ícono
`w-11 h-11 rounded-control grid place-items-center` con `bg-brand-teal/10 hover:bg-brand-teal/20` (oscuro `bg-white/12 hover:bg-white/22`). Siempre con `aria-label`.

## Navegación
- Ítem de navbar: `min-h-11 min-w-11 px-2 rounded-inner font-semibold`; hover `text-brand-teal` (oscuro `brand-orange`); activo `text-link`.
- CTA de navbar: primario pill `min-h-11 px-5`.

## Link de texto
`font-semibold text-link hover:underline underline-offset-4 min-h-11 inline-flex items-center gap-1.5` (ej. enlace del footer).

## Estados
| Estado | Tratamiento |
|---|---|
| Hover | Cambio de color (no de tamaño; el único scale es el ítem de navbar, solo con `motion-safe`) |
| Foco | Anillo/outline naranja de 2 px con offset 2 |
| Activo (pressed) | Mantiene el hover |
| Deshabilitado | No se usa en la landing; si aparece: `opacity-50`, `cursor-not-allowed`, sin hover |

## Forma
Todos los botones son `rounded-control` (pill), incluido el CTA de Contacto, el botón blanco de Useberry y las acciones del panel de accesibilidad. Los ítems de navbar son texto con área de 44 px (`rounded-lg` solo en su foco).
