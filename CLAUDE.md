# Portfolio web: notas para cualquier sesión

## Pendientes de la rama `rediseno-web`

### Re-medir la carga inicial sobre el sitio publicado y cerrar el dato del Portfolio

Cuando Sofía diga que el rediseño terminó (o antes de mergear `rediseno-web`), recordarle este pendiente y hacerlo:

1. Medir la carga inicial real de la home publicada, con la transferencia por archivo y la compresión de Vercel (por ejemplo Playwright con CDP, `Network.loadingFinished` → `encodedDataLength`, en desktop 1280 px y mobile 390 px, sin hacer scroll). Si el preview de Vercel no se puede abrir desde el entorno, pedirle la URL pública.
2. Calcular la reducción contra la **versión anterior del sitio**, que sirvió `https://sofia-alvarez-ux-iu.vercel.app/` (rama `master`) y se midió el 2026-12-13: **446 KB en desktop y 424 KB en mobile** transferidos (JS 134 KB, imágenes 272 KB, tipografías 25 KB, CSS 14 KB, HTML 2 KB). La base es esa, no el HTML único de 33 MB original.
3. Reemplazar la cifra estimada en los dos lugares donde aparece:
   - `src/app/components/Projects.tsx`: `result` del proyecto "Sitio web personal" (hoy `-35%` / "…(estimado)").
   - `src/app/components/ui/PortfolioCaseStudy.tsx`: la métrica "carga inicial" (hoy `275 KB` con la leyenda "estimada, 35 % menos que antes").
4. Quitar la palabra "estimado/estimada" y los comentarios `TODO`, y borrar esta sección.

Contexto: la cifra actual es una **estimación** hecha en local sobre el build de `rediseno-web` (commit `2062fa6`): **274 KB** con brotli y 8 archivos (JS 125 KB, imágenes 71 KB, tipografías 61 KB, CSS 16 KB, HTML 1 KB), sin Google Analytics (no se pudo medir desde el entorno). Frente a 446 KB (desktop) y 424 KB (mobile) da entre 35 % y 39 % menos. Sofía pidió dejarla marcada como estimada y ajustarla después de medir el sitio publicado.
