# Fondos decorativos

## Estrellas — `skyStars(isDark, seed)` (exportada desde `Projects.tsx`)
64 estrellas determinísticas por sección (el `seed` evita que se repitan). Claro: grises, teal y naranja. Oscuro: blancas. Siempre `aria-hidden`, `pointer-events-none`.

## `StarTrekBackground` (hero)
Props: `isDark`, `paused`, `focusRef`, `veils` (true), `drop` (false).
- Con `drop`, el velo toma forma de **lágrima** y las estrellas convergen al chevrón (centro inferior, `AY = H − 48`).
- `paused` viene de `useA11y().reduceMotion`.

## Halo de Contacto
Estrellas estáticas (`skyStars(isDark, 3)`) + halo naranja `radial-gradient(75% 60% at 50% 100%, rgba(255,131,0,.24), transparent 72%)` (oscuro `.32`).

## Nebulosa de Recomendaciones
Capa teal + naranja que sobresale `-top-[480px] -bottom-[480px]`; la sección es `z-[2]` para quedar por encima de las vecinas.

## Separador del footer
Ver [navbar y footer](../componentes/navbar-y-footer.md).

## Reglas
- Las estrellas y demás fondos decorativos son de la landing. **Los casos de estudio van con fondo liso**, salvo que se pida para uno en particular.
- Decoración no transmite información y no recibe foco.
- Nunca baja el contraste del texto: medir sobre el punto más claro del fondo.
- Se detiene con `reduceMotion`.
