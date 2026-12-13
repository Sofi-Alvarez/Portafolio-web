# Tipografía

## Escala (8 pasos, piso de 14 px)

| Token | px | Rol | Ejemplo en el sitio |
|---|---|---|---|
| `text-caption` | 14 | Etiquetas, chips, texto secundario | Eyebrows en mayúsculas, pills de stack |
| `text-body` | 16 | Cuerpo | Párrafos, botones `md`, botones `lg` en mobile |
| `text-body-lg` | 18 | Cuerpo destacado | Bajada del hero, botones `xl` (Contacto, menú mobile) y `lg` desde `sm`, lead de Proceso |
| `text-lead` | 20 | Bajadas y citas | Título de tarjeta Useberry (mobile), citas |
| `text-title-sm` | 24 | Título de tarjeta (h3) | Número de proyecto, título de tarjeta |
| `text-stat` | 36 | Números destacados y h2 en mobile | Métricas, h2 en mobile |
| `text-title` | 48 | Título de sección (h2) en desktop | `lg:text-title` |
| `text-display` | 72 | Título principal (h1) en desktop | Hero |

No hay tamaños intermedios. Si una pieza "no entra", se acorta el texto o se cambia la maqueta; no se inventa un tamaño.

## Pesos: solo tres

| Peso | Clase | Uso |
|---|---|---|
| 400 | `font-normal` | Cuerpo, secundarios |
| 600 | `font-semibold` | Etiquetas, botones, links de navegación, énfasis dentro de un párrafo (`<b className="font-semibold">`) |
| 800 | `font-extrabold` | Títulos (h1, h2, h3), números |

> Botones, etiquetas y títulos llevan **siempre el peso y el tamaño explícitos**. La landing no depende de los estilos base por elemento (verificado quitando `legacy-casos.css`: ningún título, botón ni etiqueta cambia). El peso 500 y los tamaños de `h1–h4` viven en ese archivo y solo afectan a los casos viejos.

## Roles

| Rol | Clases |
|---|---|
| h1 (hero) | `text-stat sm:text-title lg:text-display font-extrabold leading-[1.08] text-ink` |
| h2 (sección) | `SectionTitle`: `text-stat lg:text-title font-extrabold leading-tight text-ink` |
| h3 (tarjeta) | `text-title-sm font-extrabold text-ink` |
| Bajada (lead) | `SectionLead`: `text-body-lg text-ink-body` (Proceso, con ancho máx. `max-w-[40rem]`, y Contacto, con `max-w-xl`) |
| Cuerpo | `text-body text-ink-body` |
| Eyebrow / etiqueta | utilidad `eyebrow` (`text-caption`, semibold, mayúsculas, `tracking-eyebrow`) + `text-link` o `text-accent-text` |
| Secundario | `text-caption text-ink-muted` |
| Botón grande | `text-body-lg font-semibold` |
| Botón estándar | `text-body font-semibold` |

## Reglas

- Interlineado: títulos `leading-tight` (h1 `1.08`); cuerpo el del navegador por defecto.
- Familias: `font-sans` (Inter variable, alojada en el sitio: `@fontsource-variable/inter` en `src/styles/fonts.css`, sin pedir nada a Google Fonts) para todo; `font-legible` (Atkinson Hyperlegible) solo la activa el panel de accesibilidad con "Fuente legible".
- Mayúsculas solo en etiquetas, siempre con la utilidad `eyebrow` (caption, semibold, tracking 0,1 em). El color lo pone el contexto.
- Largo de línea cómodo: bloques de lectura no pasan de ~`40rem`.
- Un solo `h1` por página; los `h2` son las secciones; no se saltan niveles.

## Carga de tipografías
- **Home:** Inter variable (todos los pesos en un archivo, ~48 KB el subconjunto latino) y Manrope 800, que solo dibuja el texto de los glifos de herramientas de Sobre mí (`ToolGlyph`, ~14 KB). Los dos salen de `src/styles/fonts.css`.
- **Atkinson Hyperlegible:** se descarga solo cuando se activa "Fuente legible" en el panel de accesibilidad.
- **Casos de estudio:** Manrope 400–700 e Instrument Serif cursiva solo los usa el caso de Milestone, y se cargan en su chunk (`ui/milestoneFonts.ts`). No viajan en la home.
- No se vuelve a pedir ninguna tipografía a un servidor de terceros. Una familia nueva se aloja igual (`@fontsource/*`) y se importa solo donde se usa.
