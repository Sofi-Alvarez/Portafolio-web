# Superposiciones: Tooltip, Menú, Modal y Toast

Componentes habituales que la landing todavía no usa. Se definieron con tokens que ya existían y están en `/design-system`. Todos se cierran con **Esc**, devuelven el foco a quien los abrió y respetan el movimiento reducido (sistema o panel de accesibilidad). Capas: modal 60, popover 65, toast 70.

## `Tooltip` (`ds/Tooltip.tsx`)
- Aclara un control, sobre todo un botón de ícono. Aparece con el mouse y con el foco del teclado; Esc lo cierra.
- Fondo `ink`, texto `page`, `text-caption font-semibold`, radio 12 px (`rounded-inner`), flecha de 6 px. Transición `duration-fast`.
- No contiene nada que haya que tocar. El nombre accesible del control sigue en su `aria-label`; el tooltip se enlaza con `aria-describedby`.

## `Menu` (`ds/Menu.tsx`)
- Botón `secondary` `md` que abre una lista de acciones. Contenedor `rounded-card` (16 px), borde `line-strong`, `shadow-float`, `p-2`, ancho mínimo 15 rem.
- Ítems de 44 px, `rounded-inner`, hover y foco `tint`; el destructivo va en `error`. Separador de 1 px `divider`.
- Teclado: Enter, Espacio o flecha abajo abren y llevan el foco al primer ítem; flechas, Inicio y Fin mueven (con vuelta); Esc cierra y devuelve el foco al botón; Tab cierra. Clic afuera cierra.

## `Modal` (`ds/Modal.tsx`)
- Pieza única, así que lleva el radio protagonista (`rounded-card-featured`, 24 px), borde `line-strong`, `shadow-float`, `p-6`, ancho máximo 26 rem, sobre un velo `bg-scrim` en `z-modal`. Entra con `animate-rise`.
- Siempre con `title` (h2, nombre accesible) y botón de cerrar (`IconButton` de 44 px). El pie de acciones va alineado a la derecha: la acción principal es `primary`, la otra `secondary`.
- Mientras está abierto: el foco entra al primer control, Tab queda adentro (`useFocusTrap`), la página de atrás no se desplaza, Esc o un clic en el velo cierran y el foco vuelve al control que lo abrió.
- Se renderiza en un portal en `document.body`.

## `Toast` (`ds/Toast.tsx`)
- `ToastProvider` una sola vez arriba de la app; `const toast = useToast()` y `toast("Cambios guardados")` o `toast("No se pudo guardar", "error")`.
- Tarjeta `rounded-card`, borde `line-strong`, franja izquierda de 4 px del color del estado, ícono y texto semibold, `shadow-raise`. En mobile ocupa el ancho de pantalla con 16 px de margen; desde `sm`, 24 rem de ancho abajo a la derecha, a 16 px del borde.
- Se va solo a los 5 s; se pausa con el mouse encima y tiene botón de cerrar. Los errores se anuncian con `role="alert"`, el resto con `role="status"`. Un error nunca es el único aviso: también va en el campo.

## `useFocusTrap` (`ds/useFocusTrap.ts`)
Lleva el foco adentro, mantiene Tab dentro y llama a un callback con Esc. Lo usan `Modal` y el cajón del menú mobile de la `Navbar`.
