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

## Componente `IconButton` (`src/app/components/ds/IconButton.tsx`)
Botón de solo ícono. `label` es obligatorio y se convierte en `aria-label`.

| Prop | Valores | Uso |
|---|---|---|
| `variant` | `tint`, `outline`, `ghost` (default), `solid` | flechas del carrusel · pasos de tamaño de texto y flechas de Proceso · cerrar, tema y menú · botón flotante de accesibilidad |
| `size` | `md` (44 px, default), `sm`, `lg` (56 px) | `sm` mide 40 px a la vista y tiene un área de toque de 44 px (`hit-44`) |

- `tint`: `bg-brand-teal/10` (oscuro `bg-white/12`), hover un paso más fuerte.
- `outline`: borde `action` de 2 px (1,5 px en `sm`), hover relleno con `action` y texto `on-action`.
- `ghost`: sin fondo, hover `bg-tint`. `solid`: relleno `action` con borde blanco (oscuro `page`) y `shadow-xl`.
- Deshabilitado (atributo `disabled` o `aria-disabled`): `opacity-(--opacity-disabled)` (0,4), sin hover.
- Foco: contorno naranja de 2 px con offset 2.
- No incluye los puntos de paginación del carrusel ni los marcadores de etapa de Proceso: son controles propios.

## Componente `CircleLink` (`src/app/components/ds/CircleLink.tsx`)
Enlace de acción de las tarjetas de proyecto ("Ver caso"): texto `text-body font-semibold text-ink` con un círculo naranja (`bg-brand-orange text-on-orange`, `2.4em`) y una flecha. Al hover el círculo crece 10 %, se eleva con `shadow-lift` y la flecha se desplaza 2 px; con movimiento reducido solo cambia el color. Área de toque de 44 px (`hit-44`). Usa el `Link` de React Router.

## Navegación
- Ítem de navbar: `min-h-11 min-w-11 px-2 rounded-inner font-semibold`; hover `text-brand-teal` (oscuro `brand-orange`); activo `text-link`.
- CTA de navbar: `<Button size="md">`.

## Componente `TextLink` (`src/app/components/ds/TextLink.tsx`)
Enlace de texto: `<a>` con `href`, `<button>` sin él. Todos miden al menos 44 px de área de toque (`hit-44` o `min-h-11`) y llevan foco naranja de 2 px con offset 2 (con esquinas de 4 px).

| `variant` | Uso | Estilo |
|---|---|---|
| `inline` | Enlace dentro de una frase (email y CV de Contacto) | `font-semibold text-link underline underline-offset-4`, hover `text-action-hover` |
| `plain` | Ítem de lista con ícono (datos del footer) | `font-normal text-ink`, hover `text-link`, `gap-2.5` |
| `action` | Acción de cierre con ícono ("Volver arriba") | `font-semibold text-link`, subrayado al hover, `gap-1.5` |
| `name` | Nombre de una persona (autor de la recomendación) | `text-body-lg font-semibold text-ink`, subrayado al hover |
| `toggle` | Alterna contenido ("Leer completo") | `text-caption font-semibold text-ink`, línea inferior `border-action`, hover `text-link` |

Hay cinco variantes porque la landing usa cinco tratamientos distintos; están pendientes de consolidar.

## Estados
| Estado | Tratamiento |
|---|---|
| Hover | Cambio de color (no de tamaño; el único scale es el ítem de navbar, solo con `motion-safe`) |
| Foco | Contorno naranja de 2 px con offset 2 (`focus-visible`). Excepción: `on-brand`, en blanco |
| Activo (pressed) | Mantiene el hover |
| Deshabilitado | No se usa en la landing; si aparece: `opacity-50`, `cursor-not-allowed`, sin hover |

## Forma
Todos los botones, de texto y de ícono, son `rounded-control` (pill): el CTA de Contacto, el botón blanco de Useberry, las acciones del panel de accesibilidad y los botones de la barra (tema, menú y cerrar). No hay variante de botón con otra forma.

No son botones y llevan su propia forma: los ítems de navegación de la barra (`rounded-inner` en su área de foco), las filas del panel de accesibilidad (`rounded-inner`) y las cabeceras de tarjeta de proyecto (`rounded-card`). Los enlaces de texto (`TextLink`) usan un radio chico solo para el foco.
