# Portfolio web: notas para cualquier sesión

- **Ramas:** `master` es la rama publicada. Se publica solo cuando Sofía lo confirma.
- **Datos de los proyectos:** título, etiquetas, descripción y resultado están en `src/app/data/projects.ts` y los usan la home y la portada de cada caso.
- **Carga inicial (dato del Portfolio):** 321 KB medidos el 2026-12-23 en el sitio publicado, sin scroll y con caché vacía, contra 446 KB en desktop y 424 KB en mobile de la versión anterior (KB de 1.000 bytes; sin Google Analytics, bloqueado en el entorno). Si se vuelve a medir, actualizar `projects.ts` y `PortfolioCaseStudy.tsx`.
