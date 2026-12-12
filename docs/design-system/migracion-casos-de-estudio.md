# Checklist de migración — casos de estudio

Los casos (`/case-study/{iupi,bookie,+bank,portfolio,milestone}`) conservan la interfaz anterior y se rehacen **con el sistema de la landing**. Su estilo heredado está aislado en `src/styles/legacy-casos.css` y `ui/LegacyToolBadge.tsx`. Cuando el último caso esté migrado, borrar esos dos archivos y la línea `@import './legacy-casos.css'` de `index.css`. Para cada caso:

## Estado
- [x] **Piezas compartidas**: `CaseStudyMenuNav` (barra, progreso y menú lateral) y `CaseStudyHero` usan solo tokens y componentes del sistema (`IconButton`, `DrawerItem`, `Chip`, `Container`, `skyStars`). Sus props de color de marca (`primaryColor`, `brandColor`…) están `@deprecated` y se ignoran: borrarlas de las llamadas al migrar cada caso.
- [x] **Milestone** (`MilestoneCaseStudy` y sus 5 Explorers).
- [ ] Portfolio · [ ] +Bank · [ ] IUPI · [ ] Bookie

### Criterios que se fijaron con Milestone
- El color propio de cada producto **no** se aplica a la interfaz del caso (botones, pestañas, progreso, estados): sale del sistema. Sí se conserva como **contenido** cuando es lo que se muestra: paleta y pantallas del producto, tags de entrevistas, íconos de herramientas.
- Etiquetas de sección: se quitan. Solo queda el marcador de etapa (`01 · Discover`) como `eyebrow text-accent-text`.
- Callouts oscuros y degradés de color de producto → `Card` / `Alert` (error, warning, success) con tokens de estado.
- Chips de herramientas: `Chip variant="tool"` + `ToolGlyph` (ya no `LegacyToolBadge`). Maze lleva `color="currentColor"` para verse en oscuro.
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
- [ ] Fondo decorativo (si lleva) con `skyStars` y `aria-hidden`.

## 4. Accesibilidad
- [ ] Contraste AA medido (incluye texto sobre imagen o degradé).
- [ ] Foco visible; targets 44 px; un solo `h1`; jerarquía de títulos sin saltos.
- [ ] `alt` en imágenes; movimiento respeta `useA11y().reduceMotion`.

## 5. Verificación
- [ ] Mobile y desktop · claro y oscuro.
- [ ] Auditoría con Playwright (colores/tamaños/pesos computados) sin desvíos.
- [ ] `npm run build` sin errores.

## Limpieza al terminar
- Quitar el peso 500 de la capa base en `theme.css` (`h1–h4`, `label`, `button`).
- `PortfolioCaseStudy`: el mapa del sitio todavía lista "Skills" y "Contacto"; actualizarlo.
- Re-medir la carga inicial (ver `CLAUDE.md`).
