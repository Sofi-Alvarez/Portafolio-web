# Checklist de migración — casos de estudio

Los casos (`/case-study/{iupi,bookie,+bank,portfolio,milestone}`) se rehicieron **con el sistema de la landing**. El estilo heredado (`legacy-casos.css`, `LegacyToolBadge`) ya se borró. Este checklist sirve para cualquier caso nuevo. Para cada caso:

## Estado
- [x] **Piezas compartidas**: `CaseStudyMenuNav` («Volver al inicio» y tema en la barra, índice lateral compacto desde 1280 px, menú desplegable por debajo y progreso) y `CaseStudyHero` usan solo tokens y componentes del sistema (`IconButton`, `DrawerItem`, `Chip`, `Container`). Sus props de color de marca (`primaryColor`, `brandColor`…) están `@deprecated` y se ignoran: borrarlas de las llamadas al migrar cada caso.
- [x] **Milestone** (`MilestoneCaseStudy` y sus 5 Explorers).
- [x] Portfolio · [x] +Bank · [x] IUPI · [x] Bookie

### Criterios que se fijaron con Milestone
- Cada caso puede redefinir su color principal con el del producto (ver «Temas por caso de estudio» en [color](fundamentos/color.md)); nunca con hex sueltos en los componentes. También se conserva como **contenido** cuando es lo que se muestra: paleta y pantallas del producto, tags de entrevistas, íconos de herramientas.
- Etiquetas de sección: se quitan. Solo queda el marcador de etapa (`01 · Discover`) como `eyebrow text-accent-text`.
- Callouts oscuros y degradés de color de producto → `Card` / `Alert` (error, warning, success) con tokens de estado.
- Chips de herramientas: `Chip variant="tool"` + `ToolGlyph` (ya no `LegacyToolBadge`). Maze lleva `color="currentColor"` para verse en oscuro.
- Piezas repetidas en los casos viven en `ui/CaseStudyParts.tsx`: `FadeSection`, `StageLabel`, `ProcessStepper`, `ToolChips` y `accentOf(hex)` (traduce el hex de marca de una pieza —teal, naranja, error, neutro— a clases de tokens). No copiarlas en cada caso.
- Diagramas SVG: colores con `var(--token)` (`--surface`, `--ink`, `--ink-muted`, `--line-strong`, `--tint`, `--link`, `--accent-text`), nunca `isDark ? "#…" : "#…"`.
- Bloques de marca con texto blanco: `bg-brand-teal` (fijo en claro y oscuro; blanco sobre `#025959` da 9:1). Nunca `bg-action` con texto blanco: en oscuro `action` es celeste claro.
- Sobre fondos de color fijo, el texto usa `text-on-orange`, `text-on-action` o `text-black`/`text-white` según el relleno; `text-ink` se invierte en oscuro y falla sobre un relleno claro.
- Tipografía serif (`Instrument Serif`) fuera: las citas usan Inter en cursiva.

## 1. Fundamentos
- [ ] Sin `#hex` ni `text-gray-*` sueltos: usar `text-ink / ink-body / ink-muted / link / accent-text`.
- [ ] Tamaños solo de la escala (`text-caption … text-display`); sin `text-[Npx]`.
- [ ] Pesos solo 400 / 600 / 800; botones y etiquetas con peso explícito.
- [ ] Fondo `bg-page`; claro y oscuro verificados.
- [ ] Contenedor `max-w-6xl|7xl mx-auto px-6 lg:px-12`; ritmo `py-16 md:py-24`.

## 2. Componentes
- [ ] Botones primario/secundario del sistema (siempre pill, ver [botones](componentes/botones-y-links.md)).
- [ ] Chips y eyebrows del sistema.
- [ ] Tarjetas con radio y borde del sistema.
- [ ] Navbar/footer compartidos; título de página en `PAGE_TITLES`.

## 3. Patrones
- [ ] Encabezado de sección con `SectionTitle` y, si hace falta, `SectionLead` (sin eyebrow: la landing no lo usa en encabezados).
- [ ] Sin fondo decorativo (estrellas), salvo pedido expreso.

## 4. Accesibilidad
- [ ] Contraste AA medido (incluye texto sobre imagen o degradé).
- [ ] Foco visible; targets 44 px; un solo `h1`; jerarquía de títulos sin saltos.
- [ ] `alt` en imágenes; movimiento respeta `useA11y().reduceMotion`.

## 5. Verificación
- [ ] Mobile y desktop · claro y oscuro.
- [ ] Auditoría con Playwright (colores/tamaños/pesos computados) sin desvíos.
- [ ] `npm run build` sin errores.

## Limpieza al terminar (hecha)
- [x] Borrados `legacy-casos.css` y `LegacyToolBadge.tsx`; `.scrollbar-hide` pasó a `index.css`. Comparación píxel a píxel de la landing y los 5 casos, antes y después: sin diferencias estructurales.
- [x] `PortfolioCaseStudy`: el mapa del sitio ya no lista "Skills" (ahora "Recomend."). Revisar el resto del mapa contra la navbar actual.
- [ ] Re-medir la carga inicial (ver `CLAUDE.md`): sigue pendiente.

## Estructura de un caso (decisiones tomadas)

Las piezas están en `CaseKit.tsx` y los cinco casos las usan. `Quote`: dos por caso, como mucho.

1. Orden: portada, ficha, resultados, problema, decisiones, etapas, aprendizajes, «Mi aporte», contacto.
2. Cada título es una conclusión, con dos o tres líneas debajo. Cada dato aparece una sola vez.
3. Siempre hay algo destacado: un número real o un aporte concreto, con su prueba al lado si existe (certificado). Nunca cifras inventadas; las autoevaluaciones se dicen.
4. Las imágenes son pantallas o wireframes del producto, no diagramas de texto ni epígrafes. Al lado del título de cada etapa, sin zoom; en las decisiones, pantalla chica con zoom.
5. La conclusión, siempre a la vista; la documentación, a un clic. Un desplegable es para un documento real, no para esconder texto corrido.
   `Evidence` cierra la sección con un desplegable por documento; el nombre y un dato quedan siempre a la vista:
   entrevistas, benchmark, mapas, wireframes, sesiones, hallazgos. Cada documento tiene título-conclusión y un formato propio.
   Las pantallas de la documentación llevan zoom (`ZoomShot`).
   «Mi aporte» y «Lo que me llevo» cuentan qué hice, con qué y qué cambió; no son una lista de áreas.
   Un solo componente por sección, según lo que cuenta: `Rows` (hallazgo → respuesta), `Versus` (descartado y elegido),
   `Terms` (tres ideas cortas), `IdentityBoard` (color y tipografía) o `Table` (comparar varias cosas).
   Las etapas no son fijas: si una sección repite a otra, se une o se quita.
6. Color del producto (de su Figma) en claro y oscuro, con contraste medido. `bg-band` solo en resultados, decisiones y contacto; sin estrellas.
7. Al final de cada caso, `CaseShell` lleva al proyecto anterior (izquierda) y al siguiente (derecha), por su nombre y en el orden de la home. No repite «Volver al inicio». Es navegación general: va fuera de `<main>` y usa los colores del portfolio, no los del caso.
   La portada toma etiquetas, título y descripción de `data/projects.ts`, el mismo archivo de la home (el título dice el nombre y qué es el producto: «IUPI: aplicación mobile fintech de inversión y cripto»), y el dato principal de resultados es el de la home.
8. Barra: «Volver al inicio» y tema. Índice lateral desde 1280 px, a 100 px o más del contenido.
