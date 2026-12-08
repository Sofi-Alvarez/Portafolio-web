# Forma, sombra y movimiento

## Radios (botón pill + tarjetas en dos niveles, por rol)

Convención: el botón es siempre pill. La tarjeta se clasifica por **rol**, no por tamaño: lo que se repite es estándar, la pieza única que se destaca es protagonista. Lo de adentro de una tarjeta lleva un radio menor que la tarjeta.

| Nivel | Token (utilidad) | Valor | Uso |
|---|---|---|---|
| Botón y chip | `rounded-control` | pill | **Todos** los botones: hero, Contacto, Recomendaciones, Useberry, navbar, panel de accesibilidad |
| Tarjeta estándar | `rounded-card` | 16 px | Contenido que se repite: tarjetas de proyecto, etapas de Proceso, panel de accesibilidad |
| Tarjeta protagonista | `rounded-card-featured` | 24 px | Piezas únicas destacadas: tarjeta Useberry, tarjeta de recomendación |
| Contenido interno | `rounded-inner` | 12 px | Capturas dentro de una tarjeta de proyecto, cajas internas de Proceso |

> ⚠️ En este proyecto `rounded-xl` vale **14 px** (el tema heredado lo redefine) y no 12. Para lo interno usá `rounded-inner`. Todavía hay usos de `rounded-xl` en las filas del panel de accesibilidad.

Antes de crear una tarjeta nueva: ¿se repite en una lista? → estándar. ¿Es una pieza única que debe destacar? → protagonista.
El radio base del tema (`--radius: 0.625rem`) lo usan los componentes heredados.

## Bordes

- Línea de tarjeta: 1 px (`border`), teal al ~24–30 % de opacidad (`rgba(2,89,89,.24)` claro, `rgba(78,207,207,.30)` oscuro).
- Botón secundario: `border-2` con `text-link`.
- Barra lateral de tarjeta de proyecto: 12 px con `BAR_GRADIENT` (arriba en mobile cuando está abierta).

## Sombras

| Uso | Valor |
|---|---|
| Navbar con scroll | `shadow-md` (transparente sin sombra en el hero) |
| Captura de proyecto (md+) | `shadow-capture` = `0 24px 50px -20px rgba(0,0,0,0.45)` |

El resto del sistema es plano: la jerarquía la dan color y borde, no elevación.

## Movimiento

| Token | Valor |
|---|---|
| Easing estándar | `ease-standard` = `cubic-bezier(0.22, 1, 0.36, 1)` (en Motion: `ease: [0.22,1,0.36,1]`) |
| Hover/color | `duration-300` (`duration-200` en controles chicos) |
| Apertura de tarjeta | `duration-[400ms]`, contenido con `delay-[250ms]` |
| Entrada del hero | 0,7–0,9 s, escalonada con delays 0,10 / 0,18 / 0,26 / 0,36 s |
| Chevrón del hero | rebote infinito de 2 s |
| Retraso de hover en acordeón | 150 ms (`HOVER_DELAY_MS`), evita aperturas accidentales |
| Proceso: expandir fila | `grid-template-rows .3s` |

### Reglas

- Todo movimiento decorativo se pausa con `useA11y().reduceMotion` (preferencia del sistema **o** botón del panel "Pausar animaciones").
- Con movimiento reducido: sin rebote, sin parallax, sin animación continua; las transiciones de estado pasan a ~0,2 s o instantáneas.
- Los scrolls por JS usan `scrollBehavior()` (`Process.tsx`), que devuelve `auto` si hay reducción de movimiento.
- Nada parpadea más de 3 veces por segundo.
