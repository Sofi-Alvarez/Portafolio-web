# Botones y links

## Primario (relleno)
| | Claro | Oscuro |
|---|---|---|
| Fondo | `brand-teal` `#025959` | `brand-teal-light` `#4ECFCF` |
| Texto | blanco | `#0A1313` |
| Hover | `#014040` | `#7FDDDD` |

Hero (pill): `inline-flex items-center justify-center rounded-full px-5 py-3.5 text-body sm:px-8 sm:py-4 sm:text-body-lg font-semibold whitespace-nowrap transition-colors`
Foco: `focus:ring-2 ring-brand-orange ring-offset-2`.

## Secundario (contorno)
`rounded-full border-2 px-5 py-3.5 text-body sm:px-8 sm:py-4 sm:text-body-lg font-semibold text-link`, borde `brand-teal` / `brand-teal-light`, hover `bg-brand-teal/10` (oscuro `brand-teal-light/10`). En el hero lleva velo `bg-[#F6F9F9]/20` para sostener contraste sobre las estrellas.

## Sobre fondo de marca (Useberry)
Botón blanco: `bg-white text-brand-teal hover:bg-[#F0F7F7] rounded-xl px-5 py-3 font-semibold`, foco blanco. Es el único caso de texto `#025959` sobre superficie clara estática.

## Botón de ícono
`w-11 h-11 rounded-full grid place-items-center` con `bg-brand-teal/10 hover:bg-brand-teal/20` (oscuro `bg-white/12 hover:bg-white/22`). Siempre con `aria-label`.

## Navegación
- Ítem de navbar: `min-h-11 px-2 rounded-lg font-semibold`; hover `text-brand-teal` (oscuro `brand-orange`); activo `text-link`.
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

## Deuda a unificar
- El CTA de **Contacto** (`rounded-xl px-7 py-4 text-body-lg`) y el botón de **Useberry** (`rounded-xl`) usan 12 px de radio mientras los botones del hero y Recomendaciones son `rounded-full`. Decidir una sola forma de botón antes de migrar los casos.
