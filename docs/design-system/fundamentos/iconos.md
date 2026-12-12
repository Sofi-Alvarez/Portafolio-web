# Íconos

Los íconos salen de la landing: una sola librería, tres tamaños y el color del contexto.

## Librería y trazo
- **Librería:** `lucide-react`, siempre. No se mezclan otras librerías ni emojis como ícono.
- **Trazo:** el que trae lucide (2 px en 24 px). No se cambia salvo en las excepciones de abajo.
- **Ícono propio:** el símbolo universal de acceso del botón flotante del panel (`UniversalAccessIcon`, en `AccessibilityToolbar.tsx`) y los íconos de estado de `ds/tone.tsx` (`ToneIcon`). Los dos usan trazo redondeado (`round` en extremos y uniones) sobre un viewBox de 24 y toman el color del texto (`currentColor`).

## Tamaños
Se escriben con el token, nunca con `w-N h-N`.

| Clase | Valor | Uso |
|---|---|---|
| `size-(--size-icon-sm)` | 16 px | Dentro de texto o de enlaces: "Volver arriba", "Leer el artículo", el corazón del footer, el botón de cerrar de un toast |
| `size-(--size-icon)` | 20 px | Estándar en botones de ícono, filas del panel, alertas, tarjetas de elección, interruptores, Sol/Luna de la barra |
| `size-(--size-icon-lg)` | 24 px | Menú y cerrar del cajón mobile de la barra |

El área táctil no depende del ícono: lo envuelve un `IconButton` de 44 px como mínimo (ver [botones](../componentes/botones-y-links.md)).

## Color
- **Hereda del contexto** (`currentColor`). El ícono no define su color, lo define el elemento que lo contiene: `text-ink-body` en la barra, `text-link` en filas del panel, el color de estado en alertas y toasts.
- **Excepciones con color propio:** el corazón del footer (`text-brand-orange` y `fill-brand-orange`) y la estrella de Proyectos (`text-brand-orange`).
- **Relleno:** solo en esos dos y en el destello de Proceso (`Sparkles`). El resto va en contorno.

## Accesibilidad
- **Decorativo** (acompañado de texto): `aria-hidden="true"`.
- **Solo ícono:** va dentro de un `IconButton`, que exige `label` y lo convierte en `aria-label`. El ícono sigue con `aria-hidden`.
- **Heart con significado:** el del footer lleva `aria-label="amor"` porque no hay texto que lo explique.
- **Estado:** nunca solo color. Los tipos de mensaje (éxito, error, advertencia, info) llevan su ícono propio además del color (`ToneIcon`).

## Qué ícono para qué
| Acción o concepto | Ícono |
|---|---|
| Cerrar | `X` |
| Abrir menú | `Menu` |
| Tema claro / oscuro | `Sun` / `Moon` |
| Enlace externo o "ir a" | `ArrowUpRight` |
| Volver arriba | `ArrowUp` |
| Anterior / siguiente | `ArrowLeft` / `ArrowRight` |
| Desplegar | `ChevronDown` |
| Descargar | `Download` |
| Contacto | `Mail`, `Linkedin`, `MapPin` |

## Excepciones de tamaño que quedan en la landing
Valores sueltos que todavía no usan token y se dejaron para no cambiar nada visible. Si se quieren unificar, hay que decidir su tamaño:
- **18 px:** `ArrowUpRight` de Sobre mí y las flechas anterior y siguiente de Proceso.
- **14 px:** íconos de las etiquetas de Proceso ("Lo decido yo", "La IA", "Itero cuando").
- **30 px:** la estrella de Proyectos.
