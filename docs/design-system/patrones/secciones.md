# Patrón de sección

```
<section id="…" class="relative overflow-hidden py-16 md:py-24 bg-page">
  <fondo decorativo aria-hidden />          ← estrellas / nebulosa (ver fondos.md)
  <div class="relative z-(--z-content) max-w-narrow mx-auto px-6 lg:px-12">
    <SectionTitle />                         ← h2: text-stat lg:text-title font-extrabold leading-tight text-ink
    <SectionLead />                          ← bajada (opcional): text-body-lg text-ink-body
    <contenido />
  </div>
</section>
```

## Reglas
- Siempre `id` (anclas de la navbar) y fondo `bg-page`.
- Encabezado: `SectionTitle` (h2) y, si la sección lo necesita, `SectionLead` (Proceso y Contacto). La landing no usa eyebrow en los encabezados de sección; el eyebrow queda para etiquetas internas (Sobre mí, footer, panel).
- La alineación, los márgenes y el ancho de la bajada los pone cada sección con `className`: el componente solo define tipografía y color. Proyectos y Recomendaciones centran el título; Proceso y Contacto centran título y bajada; Sobre mí lo alinea a la izquierda con `mb-6`.
- Contenedor `max-w-narrow` (72 rem) para Proyectos, Proceso y Recomendaciones; `max-w-content` (80 rem) para Sobre mí y Contacto.
- La sección de cierre (Contacto) usa `py-24 md:py-40`.
- El contenido siempre `relative` sobre el fondo decorativo.
