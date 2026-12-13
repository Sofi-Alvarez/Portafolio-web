# Analítica del portfolio

Qué se mide, cómo se nombra y qué hay que configurar en la consola de Google Analytics 4 (GA4).
El código vive en `src/utils/analytics.ts` (envío y consentimiento), `src/hooks/useAnalytics.ts`
(páginas, scroll, tiempo por sección y clics) y `src/app/components/ConsentBanner.tsx` (aviso de cookies).

## Piezas

| Pieza | Qué hace |
|---|---|
| **GA4** (`G-5713WXGF86`) | Se carga en `index.html`. Es el único ID: `GA_ID` en `analytics.ts` es el mismo. |
| **Vercel Analytics** | Visitas y páginas sin cookies. Mide siempre, aun si se rechazan las cookies. No tiene eventos propios. |
| **Consent Mode v2** | `index.html` arranca con `analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization` en `denied`. |
| **Aviso de cookies** | Mientras la persona no elige, GA4 no guarda cookies ni la identifica. "Aceptar" habilita solo `analytics_storage`; la publicidad queda siempre denegada. |

La elección se guarda en `localStorage` (`analytics-consent`: `granted` o `denied`) y se puede cambiar desde
**Preferencias de cookies**, en la barra inferior del footer. Si la persona ya había aceptado, `index.html` lo aplica
antes de configurar GA4.

Mientras el consentimiento está denegado, Google recibe señales sin cookies (modo avanzado de Consent Mode); GA4 las
usa para modelar y no identifica a la persona.

## Convenciones

- Nombres de evento en `snake_case`, en inglés, hasta 40 caracteres.
- Parámetros al estilo GA4 (`link_label`, `section_id`…). Los `event_category` y `event_label` de Universal Analytics ya no se usan.
- Nunca se envían datos personales: los `mailto:` y `tel:` mandan solo el tipo (`link_domain: "mailto"`), las URL salen sin query ni hash,
  y las recomendaciones se identifican por número, no por el nombre de quien las escribió.
- Un evento que se dispara por un clic en un enlace lleva `data-ga-*` en el elemento (ver abajo). Un evento de estado
  (proyecto abierto, tema, accesibilidad) se dispara con `trackEvent(...)` desde el componente.

## Eventos

### Páginas y recorrido

| Evento | Cuándo | Parámetros |
|---|---|---|
| `page_view` | Al cargar y en cada cambio de ruta. La config de GA4 trae `send_page_view: false`: lo manda `useAnalytics`. | `page_path`, `page_location`, `page_title` |
| `section_view` | La primera vez que una sección queda a la vista en esa página. | `section_id`, `page_path` |
| `section_time` | Al salir de una sección, al esconder la pestaña, al irse de la página y al cambiar de ruta. Informa lo acumulado desde el último aviso. | `section_id`, `visible_seconds`, `page_path` |
| `scroll_depth` | Una vez por página al llegar a 25, 50, 75 y 90 %. | `percent_scrolled` |

**Cómo se mide el tiempo por sección.** Una sección cuenta como "a la vista" mientras se ve al menos la mitad de ella o
la mitad de la pantalla (lo que sea menor) y la pestaña está activa. Si hay varias a la vez, cuenta la que más se ve.
Un tramo de menos de 1 s no se informa solo: se acumula hasta llegar. Para saber cuánto estuvo una persona en total en una
sección, hay que **sumar** `visible_seconds`; una persona que vuelve a la misma sección genera más de un evento.
No se detecta inactividad: una pestaña abierta y visible sin tocar cuenta como tiempo.

Secciones de la home: `home`, `projects`, `process`, `about`, `recommendations`, `contact` y `footer`.
En los casos de estudio se usan los ids de cada sección (`resumen`, `metodologia`, `empatizar`…) y `footer`.

### Objetivos (marcar como evento clave en GA4)

| Evento | Cuándo | Parámetros |
|---|---|---|
| `contact_click` | Clic en el email, en LinkedIn o en el botón "Contactar" del final de un caso. | `method` (`email`, `linkedin`, `case_cta`), `link_label`, `page_section` |
| `cv_download` | Clic en "Obtener currículum" (contacto) o "Currículum (PDF)" (footer). | `link_label`, `page_section`, `link_url` |
| `case_read` | Una vez por visita, al llegar al 75 % de scroll en un caso de estudio. | `case_id`, `percent_scrolled`, `read_seconds` (tiempo visible hasta ese momento) |
| `code_click` | Clic en un enlace al repositorio (Portfolio, Bookie). | `link_label`, `link_url`, `page_section` |

`read_seconds` sirve para filtrar lecturas apuradas: una persona que baja un caso entero en 5 s llega al 75 % sin leerlo.

### Interacciones

| Evento | Cuándo | Parámetros |
|---|---|---|
| `project_open` | Se abre un panel de la lista de proyectos (clic, foco o pasar el mouse). | `project_title` |
| `case_open` | Clic en "Ver caso" de un proyecto. | `link_label` (título del proyecto), `link_url` |
| `process_stage_view` | Se elige una etapa en Proceso. | `stage` (1 a 7), `stage_name`, `view` (`desktop`, `mobile`) |
| `recommendation_view` | Se cambia de recomendación en el carrusel. | `slide_index`, `slide_count` |
| `nav_click` | Clic en un ítem de la barra o del menú mobile. | `link_label`, `menu` (`desktop`, `mobile`) |
| `cta_click` | Clic en los botones del hero ("Hablemos", "Ver proyectos"). | `link_label`, `page_section` |
| `article_click` | Clic en el enlace al artículo de Useberry. | `link_label`, `link_url` |
| `outbound_click` | Clic en cualquier otro enlace a un sitio externo (sin `data-ga-action`). | `link_url`, `link_domain`, `page_section` |
| `theme_toggle` | Se cambia entre claro y oscuro. | `theme` (el tema nuevo) |
| `a11y_panel_open` | Se abre el panel de accesibilidad. | – |
| `a11y_setting` | Se cambia un ajuste del panel (texto, contraste, movimiento…). | `setting`, `value` |
| `a11y_profile` | Se activa o desactiva un perfil (visión, dislexia…). | `profile` |
| `a11y_reset` | Se restablece el panel. | – |
| `a11y_read_aloud` | Se activa "Leer la página en voz alta". | – |

### Eventos que mide GA4 solo

Con la medición mejorada de GA4 quedan activos `first_visit`, `session_start`, `user_engagement`, `scroll` (al 90 %) y
`click` de salida. Conviven con los de arriba sin duplicarse en nombre; si querés evitar el doble conteo del scroll,
desactivá "Scrolls" en la medición mejorada.

## Cómo agregar un evento

1. **Clic en un enlace o botón:** poné `data-ga-action="nombre_del_evento"` en el elemento. Todos los demás
   `data-ga-*` pasan como parámetros: `data-ga-label` → `link_label`, `data-ga-category` → `link_category`,
   `data-ga-method="email"` → `method`. La sección (`page_section`) y la URL del enlace se agregan solos.
2. **Cambio de estado:** `trackEvent("nombre", { parametro: valor })`. Para que no dispare en el primer render, usá
   `useTrackChange(valor, (nuevo) => trackEvent(...))`.
3. Agregalo a las tablas de arriba.

## Configuración en la consola de GA4 (no se puede hacer desde el código)

1. **Eventos clave:** en Administrar → Eventos, marcar como evento clave `contact_click`, `cv_download`, `case_read` y `code_click`.
2. **Dimensiones personalizadas** (alcance *Evento*), para poder usar estos parámetros en informes:
   `section_id`, `link_label`, `method`, `project_title`, `case_id`, `stage_name`, `menu`, `theme`, `setting`, `profile`, `page_section`.
3. **Métrica personalizada** (alcance *Evento*, unidad *Segundos*): `visible_seconds` y `read_seconds`.
4. **Retención de datos:** en Configuración de datos → Recopilación de datos, pasar de 2 a 14 meses.
5. **Filtro de tráfico interno:** definir tu IP en Flujos de datos → Configurar → Definir tráfico interno, y activar el filtro.
6. **Medición mejorada:** desactivar "Cambios de página basados en el historial del navegador" (en *Vistas de página*). La app ya manda
   `page_view` en cada ruta; si queda activa, cada cambio de ruta se cuenta dos veces.
7. **Google Signals y publicidad:** dejar desactivados. El aviso solo pide permiso para analítica.

Las dimensiones y métricas personalizadas empiezan a juntar datos desde el día en que se crean: conviene crearlas antes de
publicar.

## Verificar

- **En vivo:** en GA4, Administrar → DebugView, o la extensión *Tag Assistant*. Con `?debug_mode=1` en la URL, los eventos aparecen al instante.
- **En el navegador:** en la consola, `dataLayer.filter(a => a[0] === "event")` lista lo enviado. Antes de aceptar el aviso debe aparecer
  `["consent","default",{analytics_storage:"denied",…}]` y ningún `consent update`.

## Qué cambió respecto de la versión anterior

| Antes | Ahora |
|---|---|
| `GA_ID = "G-XXXXXXXXXX"` en el código: los `page_view` de cada ruta iban a una propiedad que no existe. | Un solo ID real (`G-5713WXGF86`); `page_view` en cada ruta. |
| GA4 cargaba siempre, sin pedir permiso. | Consent Mode v2 con aviso. |
| `engagement_time` en `beforeunload` (se pierde en mobile y al cerrar pestañas). | `section_time` por sección, con envío al esconder la pestaña. |
| `event_category` y `event_label`. | Parámetros de GA4. |
| `cta_click` para todo contacto, `github_click`, `download_cv`, `linkedin_click`, `email_click`, `project_click`. | `contact_click`, `code_click`, `cv_download`, `case_open`; `cta_click` queda para los botones del hero. |
