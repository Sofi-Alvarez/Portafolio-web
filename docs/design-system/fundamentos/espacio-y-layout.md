# Espacio y layout

## Contenedores

| Contenedor | Clases | Dónde |
|---|---|---|
| Estándar | `max-w-6xl mx-auto px-6 lg:px-12` | Proyectos, Proceso, Recomendaciones |
| Ancho | `max-w-7xl mx-auto px-6 lg:px-12` | Navbar, Sobre mí, Contacto, Footer |
| Lectura | `max-w-[40rem]` | Bajada de Proceso |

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
