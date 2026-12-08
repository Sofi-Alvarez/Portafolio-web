# Patrón de sección

```
<section id="…" class="relative overflow-hidden py-16 md:py-24 bg-page">
  <fondo decorativo aria-hidden />          ← estrellas / nebulosa (ver fondos.md)
  <div class="relative max-w-6xl mx-auto px-6 lg:px-12">
    <eyebrow />                              ← text-caption uppercase tracking-[0.1em]
    <h2 class="text-stat lg:text-title font-extrabold leading-tight text-ink" />
    <p class="text-body-lg text-ink-body max-w-[40rem]" />   ← bajada
    <contenido />
  </div>
</section>
```

## Reglas
- Siempre `id` (anclas de la navbar) y fondo `bg-page`.
- Encabezado: eyebrow → h2 → bajada, en ese orden y con esos estilos.
- Contenedor `max-w-6xl` para contenido en grilla; `max-w-7xl` para secciones de ancho completo (Sobre mí, Contacto).
- La sección de cierre (Contacto) usa `py-24 md:py-40`.
- El contenido siempre `relative` sobre el fondo decorativo.
