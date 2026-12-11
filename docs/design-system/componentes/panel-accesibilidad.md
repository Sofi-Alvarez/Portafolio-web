# Panel de accesibilidad — `AccessibilityToolbar.tsx`

- Disparador: ícono `UniversalAccessIcon` (figura universal), botón flotante `w-14 h-14 rounded-control shadow-xl` abajo a la derecha (`right-4 bottom-4 sm:right-6 sm:bottom-6`), primario teal / cian.
- Controles propios del panel, ahora componentes del sistema: `Switch` (`ds/Switch.tsx`, fila de 44 px con `role="switch"`, pista de 48 × 28 px y perilla de 20 px; apagado `switch-off`, encendido `action` con perilla `on-action`) y `ChoiceCard` (`ds/ChoiceCard.tsx`, tarjeta de elección con `aria-pressed`, ícono en caja de 36 px; seleccionada: borde `brand-orange` y fondo `brand-orange/10`; radio 12 px).
- **"Pausar animaciones"** es el último interruptor de **Ajustes** (`role="switch"`). Es el único control de movimiento del sitio.
- Pesos 600 (etiquetas) / 400 (descripciones), tinta con tokens, etiquetas con `tracking-[0.1em]`.
- Estado compartido vía `useA11y()`; `reduceMotion` es verdadero si el sistema pide reducir movimiento **o** el switch está activo. Agrega la clase `a11y-reduce-motion` al `<html>`.
- Panel no modal: cierra con `Esc`, con el botón de cerrar (44 px) o al hacer clic afuera, y devuelve el foco al disparador.

Qué lo consume hoy: `Hero` (estrellas y chevrón), `Process` (animaciones del diagrama), `scrollBehavior()`.

## Radios
Panel `rounded-card` (16 px); filas de interruptores, tarjetas de perfil y cuadrito de ícono `rounded-inner` (12 px); botones − / + y cerrar `rounded-control`; pista y perilla de los interruptores son círculos.
