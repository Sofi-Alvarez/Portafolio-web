# Carga y vacío: Skeleton, Barra de progreso y Estado vacío

## `Skeleton` (`ds/Skeleton.tsx`)
- Reserva el lugar mientras carga el contenido, para que la página no salte. Bloque con degradé de `divider` y brillo suave (`animate-(--animate-shimmer)`, 1,4 s). Con movimiento reducido queda quieto.
- El tamaño lo pone quien lo usa (`h-4 w-3/5`, `h-28 rounded-inner`). Es decorativo (`aria-hidden`); el contenedor que carga lleva `aria-busy`.

## `ProgressBar` (`ds/ProgressBar.tsx`)
- Pista y relleno pill de 12 px: pista `divider`, relleno `action`; el relleno avanza con `duration-slower`. `role="progressbar"` con `aria-valuenow`, `aria-valuemin`, `aria-valuemax` y `aria-label`.
- Siempre va con el número o con "etapa 3 de 5" al lado: el avance no se dice solo con el relleno.

## `EmptyState` (`ds/EmptyState.tsx`)
- Cuando una lista no tiene nada que mostrar: ícono de 56 px sobre `tint` (`link`), título `text-body-lg font-semibold`, una línea de ayuda de hasta 34 caracteres y, si corresponde, una sola acción (`Button`).
