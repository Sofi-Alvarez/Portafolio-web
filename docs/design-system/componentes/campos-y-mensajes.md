# Campos de formulario y mensajes de estado

Todavía no hay campos en la landing: estas piezas están definidas para Contacto y para los casos de estudio que se rehagan. Se ven en la página `/design-system` (sección "Campos y mensajes").

## Colores de estado

| Estado | Token | Claro | Oscuro | Nota |
|---|---|---|---|---|
| Éxito | `success` | `#17693A` | `#5FD38A` | Verde nuevo |
| Error | `error` | `#B42318` | `#FF8A80` | Rojo nuevo |
| Advertencia | `warning` | `#AD4E00` | `#FF8300` | Alias de `accent-text` |
| Información | `info` | `#025959` | `#4ECFCF` | Alias de `link` |

Los cuatro pasan 4,5:1 como texto sobre el fondo y sobre una tarjeta. **Un estado nunca se comunica solo con color:** siempre lleva ícono y texto. El mensaje de error usa `role="alert"`; los demás `role="status"`.

## Campo de texto

| Propiedad | Valor |
|---|---|
| Alto | `min-h-11` (44 px; 48 px en mobile si es el campo principal) |
| Forma | `rounded-inner` (12 px). El botón es pill; el campo no |
| Fondo | `bg-surface` |
| Contorno | `border border-field-border` (1 px). `field-border` = `#6A8484` claro / `#5E8080` oscuro: **3:1 mínimo contra el fondo** (WCAG 1.4.11). No bajar su contraste |
| Relleno | `px-3.5` |
| Texto | `text-body text-ink`; placeholder `text-ink-muted` |
| Etiqueta | `text-caption font-semibold text-ink`, siempre visible y asociada con `for`/`id`. El placeholder nunca reemplaza a la etiqueta |
| Ayuda | `text-caption text-ink-muted`, debajo del campo |
| Foco | contorno global de 2 px (`--focus-width`, `--focus-offset`) y `focus-visible:border-action` |
| Error | `aria-invalid="true"` (da `border-2 border-error`) + mensaje debajo en `text-caption font-semibold text-error`, vinculado con `aria-describedby` |
| Deshabilitado | `disabled:opacity-(--opacity-disabled) disabled:pointer-events-none` |

## Mensaje de estado

Componente `Alert` (`ds/Alert.tsx`): `<Alert tone="success|error|warning|info">`. Comparte `tone.tsx` (clases e íconos por estado) con `Badge` y `Toast`.

`rounded-inner border px-3 py-2.5 text-caption text-ink`, con ícono de 20 px (`w-5 h-5`) y una palabra inicial en negrita del color del estado.

- **Borde:** el color del estado al 55 %.
- **Fondo:** el color del estado al 12 % **mezclado con `surface`** (`bg-[color-mix(in_srgb,var(--success)_12%,var(--surface))]`), no con transparencia. Con transparencia sobre el fondo de página, el naranja de advertencia baja a 3,9:1; mezclado con `surface` da 4,6:1.
- **Texto:** el cuerpo va en `text-ink`; solo la palabra inicial y el ícono usan el color del estado.
