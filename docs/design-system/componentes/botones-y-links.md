# Botones y links

## Componente `Button` (`src/app/components/ds/Button.tsx`)
Es la única fuente de los botones de texto. Se usa en la landing y en `/design-system`; no se copian clases.

| Prop | Valores | Uso |
|---|---|---|
| `variant` | `primary` (default), `secondary`, `neutral`, `on-brand` | acción principal, contorno de acción, contorno neutro, blanco sobre marca |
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
| `secondary` | borde `action`, texto `link`, hover `bg-action/10`. Con `aria-pressed="true"` se rellena de naranja (`brand-orange`, texto `on-orange`) | (mismas; el token cambia con el tema) |
| `neutral` | borde `line-strong`, texto `ink-body`, hover `bg-action/10`. Para acciones secundarias dentro de un panel (ej. "Restablecer") | (mismas; el token cambia con el tema) |
| `on-brand` | `bg-white text-brand-teal`, hover `on-brand-hover`, foco blanco | igual |

- En el hero, el secundario lleva velo `bg-page-top/20` (vía `className`) para sostener contraste sobre las estrellas.
- Todos los botones con contorno (`secondary` y `neutral`) comparten el mismo hover: `bg-action/10` en claro y oscuro. `tint` queda para filas, botones ghost y fondos sin relleno.
- `wrap` permite que la etiqueta pase a otra línea; por defecto el texto del botón no se parte (útil en el panel de accesibilidad con texto grande).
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
- `PagerDot` (`ds/PagerDot.tsx`): punto de paginación del carrusel. Área de 44 × 44 px con un indicador de 10 px; el activo se alarga a 24 px en naranja (`aria-current`). Foco con offset 2.
- No incluye los marcadores ni las filas de etapa de Proceso: son controles del patrón del diagrama (ver `tarjetas.md`).

## Componente `CircleLink` (`src/app/components/ds/CircleLink.tsx`)
Enlace de acción de las tarjetas de proyecto ("Ver caso"): texto `text-body font-semibold text-ink` con un círculo naranja (`bg-brand-orange text-on-orange`, `2.4em`) y una flecha. Al hover el círculo crece 10 %, se eleva con `shadow-lift` y la flecha se desplaza 2 px; con movimiento reducido solo cambia el color. Área de toque de 44 px (`hit-44`). Usa el `Link` de React Router.

## Navegación
- `NavItem` (`ds/NavItem.tsx`): ítem de la barra en desktop. `min-h-11 min-w-11 px-2 rounded-inner font-semibold`, hover `text-brand-teal` (oscuro `brand-orange`) con escala de 110 % si el movimiento está permitido; activo (`aria-current="location"`) en `text-link` con una línea naranja de 2 px debajo.
- `DrawerItem` (`ds/DrawerItem.tsx`): ítem del menú mobile. Fila `text-body-lg font-semibold`, `py-4 px-4 rounded-inner`, borde izquierdo de 4 px; activo con borde naranja, `text-link` y fondo `action/5` (oscuro `action/10`).
- Hover de navegación en oscuro: la barra y el cajón van a naranja (`brand-orange`), el acento de "dónde estás / a dónde vas", que también marca el ítem activo. Es una decisión tomada: `TextLink neutral` (listas de enlaces, footer) va a cian (`link`). No se unifican.
- CTA de navbar: `<Button size="md">`.

## Componente `TextLink` (`src/app/components/ds/TextLink.tsx`)
Enlace de texto: `<a>` con `href`, `<button>` sin él. Dos variantes; el tamaño de letra, el peso (en `neutral`) y el layout salen del contexto por `className`. Ambas tienen área de toque de 44 px y foco naranja de 2 px con offset 2 (esquinas de 4 px).

| `variant` | Estilo | Uso |
|---|---|---|
| `link` (default) | `font-semibold text-link underline underline-offset-4`, hover `text-action-hover`; incluye `hit-44` | Enlace dentro de una frase (email y CV de Contacto), acción de texto con ícono ("Volver arriba": `inline-flex gap-1.5 min-h-11`), alternar contenido ("Leer completo": `text-caption`) |
| `neutral` | `text-ink`, hover `text-link`, sin subrayado | Ítem de lista con ícono (footer: `inline-flex gap-2.5 min-h-11 min-w-11 font-normal`) y nombre de una persona (autor de la recomendación: `relative hit-44 text-body-lg font-semibold`) |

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
