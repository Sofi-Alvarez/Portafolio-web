# Design system del portfolio

Fuente de verdad de la interfaz de la landing (rama `rediseno-web`). Todo lo que está acá **ya existe en el código**: si algo cambia en un componente, se actualiza este documento en el mismo commit.

La versión visual con componentes reales vive en la ruta `/design-system` (no indexada).

## Índice

| Capa | Documento |
|---|---|
| Fundamentos | [Tokens](fundamentos/tokens.md) · [Color](fundamentos/color.md) · [Tipografía](fundamentos/tipografia.md) · [Íconos](fundamentos/iconos.md) · [Espacio y layout](fundamentos/espacio-y-layout.md) · [Forma, sombra y movimiento](fundamentos/forma-sombra-movimiento.md) · [Accesibilidad](fundamentos/accesibilidad.md) · [Voz y contenido](fundamentos/voz-y-contenido.md) |
| Componentes | [Botones y links](componentes/botones-y-links.md) · [Chips](componentes/chips.md) · [Tarjetas](componentes/tarjetas.md) · [Encabezado de sección](patrones/secciones.md) · [Navbar y footer](componentes/navbar-y-footer.md) · [Panel de accesibilidad](componentes/panel-accesibilidad.md) · [Campos y mensajes](componentes/campos-y-mensajes.md) · [Superposiciones](componentes/superposiciones.md) · [Datos y navegación](componentes/datos-y-navegacion.md) · [Carga y vacío](componentes/carga-y-vacio.md) |
| Patrones | [Secciones](patrones/secciones.md) · [Fondos: estrellas, nebulosas, separadores](patrones/fondos.md) |
| Migración | [Checklist para los casos de estudio](migracion-casos-de-estudio.md) |

## Principios

1. **Tokens, no valores sueltos.** Color, tamaño de texto y peso salen de `src/styles/theme.css`. No se escribe un `#hex` ni un `text-[17px]` en un componente nuevo.
2. **Un rol, un estilo.** Cada rol tipográfico (título, bajada, cuerpo, etiqueta) tiene un solo tamaño y un solo peso en todo el sitio.
3. **Claro y oscuro son iguales de importantes.** Todo componente se verifica en los dos temas y en mobile y desktop.
4. **Accesible por defecto.** Contraste AA, foco visible, targets de 44 px, movimiento pausable.
5. **Color de marca = de Sofía.** Teal `#025959` / `#4ECFCF` y naranja `#FF8300` no se reemplazan ni se mezclan con otros acentos (excepción documentada: violeta de la IA en el diagrama de Proceso).

## Dónde vive cada cosa

| Qué | Archivo |
|---|---|
| Tokens (color, tamaños, radios) | `src/styles/theme.css` |
| Legado de los casos de estudio (fuera del sistema, se borra al rehacerlos) | `src/styles/legacy-casos.css`, `ui/LegacyToolBadge.tsx` |
| Fondo de estrellas / velo | `src/app/components/ui/StarTrekBackground.tsx` |
| Estrellas por sección (`skyStars`) | `src/app/components/Projects.tsx` |
| Estado de accesibilidad (`useA11y`) | `src/app/components/AccessibilityToolbar.tsx` |
| Secciones de la landing | `src/app/components/{Hero,About,Projects,Process,Recommendations,Contact,Footer,Navbar}.tsx` |
| Analítica: eventos, consentimiento y aviso de cookies (ver [docs/analytics.md](../analytics.md)) | `src/utils/analytics.ts`, `src/hooks/useAnalytics.ts`, `src/app/components/ConsentBanner.tsx` |

## Cómo mantenerlo

- **Alcance:** el design system se define solo con lo que existe en la landing. Nada que solo use un caso de estudio entra al sistema.

- Cambio de token → editar `theme.css` **y** el documento de fundamentos correspondiente.
- Componente nuevo → agregarlo a `/design-system` con sus variantes y estados, y documentarlo en `componentes/`.
- Antes de mergear, repasar el [checklist de migración](migracion-casos-de-estudio.md) sobre lo que se tocó.
