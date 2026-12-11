# Datos y navegación: Tabs, Breadcrumb, Tabla, Badge y Avatar

## `Tabs` (`ds/Tabs.tsx`)
- Pestañas pill de 44 px, borde de 2 px `line-strong`; la activa va en `brand-orange` con `on-orange`. Panel debajo en una tarjeta de 16 px.
- Teclado: izquierda y derecha mueven (con vuelta), Inicio y Fin saltan a los extremos. Solo la pestaña activa está en el orden de Tab (tabindex móvil). Cada panel se anuncia con `aria-labelledby`.

## `Breadcrumb` (`ds/Breadcrumb.tsx`)
- `nav` con lista. Enlaces de 44 px (`rounded-inner`, semibold, `ink-body`, hover `link` sobre `tint`); el último es la página actual (`aria-current="page"`, `ink`, sin enlace). Separador `/` decorativo en `ink-muted`.

## `Table`, `Th`, `Td`, `Tr` (`ds/Table.tsx`)
- Contenedor tarjeta de 16 px con scroll propio en horizontal: en pantallas angostas la tabla se desplaza sin ensanchar la página. `caption` obligatorio.
- Encabezado en mayúsculas (`text-caption`, `tracking-eyebrow`, `ink-muted`) con línea inferior de 2 px `divider`. Filas separadas por `divider` de 1 px; la última no lleva línea.
- La primera celda de la fila es el rótulo (`Td first`: semibold, `ink`). Los números van con `numeric` (derecha y cifras tabulares).

## `Badge` (`ds/Badge.tsx`)
- Pill de 24 px, `text-caption font-semibold`. `tone` (`success`, `error`, `warning`, `info`): fondo `*-tint`, texto del color de estado y un punto delante. `count`: contador `brand-orange` con `on-orange`.
- El estado siempre se dice también con texto; el punto no es el único indicio.

## `Avatar` y `AvatarGroup` (`ds/Avatar.tsx`)
- Círculo de 32 (`sm`), 44 (`md`) o 64 px (`lg`), borde 2 px `line-strong`. Foto con `alt` = nombre; sin foto, iniciales sobre `tint` en `link` (`role="img"` con el nombre).
- `AvatarGroup`: superpuestos (−10 px), borde `page`, muestra hasta `max` (3 por defecto) y un `+N` con el resto.
