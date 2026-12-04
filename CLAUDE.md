# Portfolio web: notas para cualquier sesión

## Pendientes de la rama `rediseno-web`

### Re-medir la carga inicial y actualizar el dato destacado del Portfolio

Cuando Sofía diga que el rediseño terminó (o antes de mergear `rediseno-web`), recordarle este pendiente y hacerlo:

1. Medir de nuevo la carga inicial del sitio (`npm run build` y revisar el peso de los archivos que carga la home; mejor aún, medir la transferencia real con Lighthouse o las DevTools sobre el preview de Vercel).
2. Calcular la reducción contra el HTML único de 33 MB original: `1 - (carga nueva / 33 MB)`.
3. Actualizar el dato en los dos lugares donde aparece:
   - `src/app/components/Projects.tsx`: `result` del proyecto "Sitio web personal" (hoy `-99%` / "de carga inicial, antes un HTML de 33 MB"). Hay un comentario `TODO` justo arriba.
   - `src/app/components/ui/PortfolioCaseStudy.tsx`: la métrica "carga inicial" (hoy `225 KB`, "antes era un HTML único de 33 MB").
4. Quitar los comentarios `TODO` y borrar esta sección cuando esté hecho.

Contexto: el `225 KB` y el `-99%` (225 KB ≈ 0,7% de 33 MB) se midieron antes del rediseño. Desde entonces se agregaron secciones (Proceso, Recomendaciones), así que el valor actual puede ser distinto. Se dejó escrito con el dato vigente a propósito.
