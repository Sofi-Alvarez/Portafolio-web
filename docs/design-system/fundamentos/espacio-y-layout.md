# Espacio y layout

## Contenedores

| Contenedor | Clases | Dónde |
|---|---|---|
| Estándar | `<Container size="narrow">` (`max-w-narrow mx-auto px-6 lg:px-12`; `layered` lo apila sobre los fondos) (`--container-narrow`, 72 rem) | Proyectos, Proceso, Recomendaciones |
| Ancho | `<Container>` / `max-w-content mx-auto px-6 lg:px-12` (`--container-content`, 80 rem) | Navbar, Sobre mí, Contacto, Footer |
| Lectura | `max-w-measure` (`--container-measure`, 62 caracteres) | Párrafos largos |

Gutter: **24 px** en mobile, **48 px** desde `lg`.

## Ritmo vertical de secciones

| Sección | Padding vertical |
|---|---|
| Estándar | `py-16 md:py-24` |
| Recomendaciones | `py-16 md:py-24` + `relative z-[2]` (capa de nebulosa debajo) |
| Hero | `min-h-screen pt-36 sm:pt-40 pb-32`, contenido `max-w-5xl px-6` centrado |
| Contacto | `py-24 md:py-40` (cierre, más aire) |
| Footer | `pt-14 pb-8` |

Todas las secciones son `relative overflow-hidden` para contener estrellas y nebulosas.

## Escala de espaciado

Base de 4 px (`--spacing` de Tailwind). **Pasos permitidos:** 0,5 · 1 · 1,5 · 2 · 2,5 · 3 · 3,5 · 4 · 5 · 6 · 8 · 10 · 16 · 24 · 40 (2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 20 · 24 · 32 · 40 · 64 · 96 · 160 px). Son los que la landing usa hoy; no se inventan valores entre medio ni se escriben `p-[13px]`.

## Capas (z-index)

| Token | Valor | Para qué |
|---|---|---|
| `--z-content` | 10 | Contenido sobre los fondos decorativos (estrellas, nebulosas) |
| `--z-raised` | 20 | Zonas clicables y piezas sobre el contenido |
| `--z-guide` | 30 | Regla de lectura |
| `--z-overlay` | 40 | Velo del menú móvil y panel de accesibilidad |
| `--z-nav` | 50 | Barra de navegación y menú desplegable |
| `--z-modal` | 60 | Diálogo y su velo (`bg-scrim`): por encima de la barra |
| `--z-popover` | 65 | Menú desplegable y tooltip: pueden abrirse dentro de un diálogo |
| `--z-toast` | 70 | Avisos temporales: siempre arriba de todo |

En una clase: `z-(--z-nav)`. Los `z-[1]` y `z-[2]` de Proceso y Recomendaciones son apilamiento local dentro de la sección.

## Tamaños

| Token | Valor | Para qué |
|---|---|---|
| `--size-target` | 44 px | Área táctil mínima (la usa `hit-44`) |
| `--size-target-lg` | 48 px | Recomendado en mobile para acciones principales. Todavía ningún elemento de la landing mide 48 px: se usa en componentes nuevos que lo necesiten, no se cambia ningún botón existente |
| `--size-icon-sm` / `--size-icon` / `--size-icon-lg` | 16 / 20 / 24 px | Íconos de lucide con `size-(--size-icon-sm)`, `size-(--size-icon)` o `size-(--size-icon-lg)`; 20 px es el estándar de botón. No se usan `w-4`/`w-5`/`w-6` para íconos |

## Breakpoints (Tailwind v4 por defecto)

| Prefijo | Ancho |
|---|---|
| (base) | mobile |
| `sm` | 640 px |
| `md` | 768 px — las tarjetas de proyecto pasan de acordeón vertical a horizontal |
| `lg` | 1024 px — navbar completa, h1/h2 al tamaño de escritorio, gutter 48 px |

Se verifica siempre en mobile (~390 px) y desktop (~1440 px), en claro y oscuro.

## Grillas conocidas

- Footer: `md:grid-cols-[1.4fr_1fr_1.2fr]`.
- Tarjeta de proyecto abierta (md+): `grid-cols-2`, texto a la izquierda y captura 4:3 a la derecha.

## Targets táctiles

Todo elemento interactivo tiene un **área clickeable de al menos 44 × 44 px** (WCAG 2.5.5 y Apple HIG). En mobile, para acciones primarias se recomienda **48 × 48 px** (Material); no es obligatorio. El mínimo de WCAG 2.2 AA (2.5.8) es 24 px: nuestra regla es más exigente a propósito.

Cómo se cumple sin cambiar cómo se ve el elemento:
- Elementos con altura propia: `min-h-11` y, si el texto es corto, `min-w-11`.
- Elementos chicos que no pueden crecer (pestañas del diagrama, flechas, enlaces en línea, "Ver caso", "Leer completo"): clase **`hit-44`** junto con `relative` (o `absolute`). Agrega un área invisible de 44 × 44 centrada en el elemento.
- Elementos pegados entre sí (puntos del carrusel): el botón mismo mide 44 px y el punto visible queda centrado.

**Contacto en mobile:** el email y el CV van en filas separadas de 44 px (`max-sm:inline-flex max-sm:min-h-11`); desde `sm` siguen en una línea con `hit-44`.

## Reglas

- Separación entre secciones: la da el padding vertical, no márgenes sueltos.
- No se anidan contenedores `max-w-*`.
- Los fondos decorativos (estrellas, nebulosas) nunca determinan el alto de la sección: van `absolute` y `pointer-events-none`.
