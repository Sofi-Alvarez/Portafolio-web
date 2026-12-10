# Botones y links

## Componente `Button` (`src/app/components/ds/Button.tsx`)
Es la única fuente de los botones de texto. Se usa en la landing y en `/design-system`; no se copian clases.

| Prop | Valores | Uso |
|---|---|---|
| `variant` | `primary` (default), `secondary`, `on-brand` | acción principal, contorno, blanco sobre marca |
| `size` | `lg` (default), `xl`, `md` | `lg` CTA de sección; `xl` botón grande (Contacto, menú mobile); `md` barra y banners |
| `fullWidth` | boolean | ocupa el ancho del contenedor (Contacto, menú mobile) |
| `glow` | boolean | halo de marca, solo CTA del hero |
| `href` | string | se renderiza como `<a>`; sin `href`, `<button type="button">` |
| `className` | string | solo para contexto (ancho máximo, margen, velo del hero); no para estilos de botón |

Para animar con Motion: `motion.create(Button)` (hero y menú mobile).

**Tamaños** (los tres miden al menos 44 px de alto; el tamaño de letra sale de la escala de tipografía):
- `lg`: `px-5 py-3.5 text-body`, desde `sm`: `px-8 py-4 text-body-lg`.
- `xl`: `px-7 text-body-lg` (siempre 18 px). El alto sale del `py` que se pasa por contexto: `py-4` en Contacto, `py-3` en el menú mobile.
- `md`: `px-5 text-body`, alto mínimo 44 px. El banner de Useberry le suma `py-3` (48 px).

**Variantes**
| | Claro | Oscuro |
|---|---|---|
| `primary` | fondo `#025959`, texto `#FFFFFF`, hover `#014040` | fondo `#4ECFCF`, texto `#0A1313`, hover `#7FDDDD` |
| `secondary` | borde `action`, texto `link`, hover `bg-action/10` | (mismas; el token cambia con el tema) |
| `on-brand` | `bg-white text-brand-teal`, hover `on-brand-hover`, foco blanco | igual |

- En el hero, el secundario lleva velo `bg-page-top/20` (vía `className`) para sostener contraste sobre las estrellas.
- `on-brand` es solo para superficies de marca (banner de Useberry). Es la única variante con foco blanco.
- **Movimiento:** solo los dos botones del hero se elevan 2 px al hover y se encogen 3 % al presionar (`whileHover`/`whileTap` de Motion). El resto solo cambia de color.
- **Deshabilitado:** `opacity-(--opacity-disabled)` y `pointer-events-none`. No se usa hoy en la landing.
- **Estado activo de navegación:** el CTA de la navbar suma `ring-2 ring-brand-orange ring-offset-2` por `className`.

## Botón de ícono
`w-11 h-11 rounded-control grid place-items-center` con `bg-brand-teal/10 hover:bg-brand-teal/20` (oscuro `bg-white/12 hover:bg-white/22`). Siempre con `aria-label`.

## Navegación
- Ítem de navbar: `min-h-11 min-w-11 px-2 rounded-inner font-semibold`; hover `text-brand-teal` (oscuro `brand-orange`); activo `text-link`.
- CTA de navbar: `<Button size="md">`.

## Link de texto
`font-semibold text-link hover:underline underline-offset-4 min-h-11 inline-flex items-center gap-1.5` (ej. enlace del footer).

## Estados
| Estado | Tratamiento |
|---|---|
| Hover | Cambio de color (no de tamaño; el único scale es el ítem de navbar, solo con `motion-safe`) |
| Foco | Contorno naranja de 2 px con offset 2 (`focus-visible`). Excepción: `on-brand`, en blanco |
| Activo (pressed) | Mantiene el hover |
| Deshabilitado | No se usa en la landing; si aparece: `opacity-50`, `cursor-not-allowed`, sin hover |

## Forma
Todos los botones son `rounded-control` (pill), incluido el CTA de Contacto, el botón blanco de Useberry y las acciones del panel de accesibilidad. Los ítems de navbar son texto con área de 44 px (`rounded-lg` solo en su foco).
