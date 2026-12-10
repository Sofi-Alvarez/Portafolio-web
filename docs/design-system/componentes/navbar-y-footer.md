# Navbar y footer

## Navbar — `Navbar.tsx`
- `fixed top-0 inset-x-0 z-50`; altura `h-16 lg:h-20`; contenedor `max-w-7xl px-6 lg:px-12`.
- Transparente sobre el hero; al hacer scroll `bg-[#E8EFEF] dark:bg-[#041010] shadow-md`, transición `duration-300`.
- Ítems `font-semibold`, 44 px de alto; el activo en `text-link`.
- Toggle claro/oscuro con Sol/Luna en `text-ink-body`, `min-w-11 h-11`.
- Mobile: cajón con ítems `font-semibold` y un botón de cerrar (X, 44 px) dentro del panel, en la misma posición que el botón de la barra, que el panel tapa. El foco empieza en el botón de cerrar, Tab cicla dentro del panel, Esc cierra y el foco vuelve al botón de la barra.
- Navegación a sección: `scrollIntoView` con `scrollBehavior()` y foco a la sección.

## Footer — `Footer.tsx`
- `pt-14 pb-8`, contenedor `max-w-7xl`, grilla `md:grid-cols-[1.4fr_1fr_1.2fr]`.
- Separador: línea con degradé `#025959 → #4ECFCF 45 % → #FF8300`, afinada en los extremos con `clipPath: polygon`.
- Links: `min-h-11`, `text-ink` con hover teal; datos de contacto en `text-ink-body`.
- Solo email y LinkedIn (sin teléfono ni GitHub).
