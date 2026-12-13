/* ─── Google Analytics 4 ─────────────────────────────────────────────────────
   Toda la medición pasa por acá. La taxonomía de eventos está en docs/analytics.md.

   - El ID de medición vive en un solo lugar (GA_ID) y es el mismo que carga index.html.
   - Consent Mode v2: index.html arranca con todo denegado. Mientras la persona no acepta,
     GA4 no guarda cookies ni la identifica; si acepta, setConsent("granted") lo habilita.
   - Los eventos usan nombres y parámetros en el estilo de GA4 (snake_case, sin
     event_category / event_label, que eran de Universal Analytics).
   ─────────────────────────────────────────────────────────────────────────── */

export const GA_ID = "G-5713WXGF86";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

export type EventParams = Record<string, string | number | boolean | undefined>;

/* ── Consentimiento ───────────────────────────────────────────────────────── */

export type ConsentChoice = "granted" | "denied";

const CONSENT_KEY = "analytics-consent";
const CONSENT_CHANGE = "analytics-consent-change";
const CONSENT_OPEN = "analytics-consent-open";

/** Elección guardada de la persona, o null si todavía no eligió */
export function getConsent(): ConsentChoice | null {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch {
    return null; // storage bloqueado: se vuelve a preguntar en cada visita
  }
}

/** Guarda la elección y se la comunica a Google (solo analytics; la publicidad queda siempre denegada) */
export function setConsent(choice: ConsentChoice): void {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* sin storage: la elección vale solo para esta visita */
  }
  if (isGtagReady()) {
    window.gtag("consent", "update", {
      analytics_storage: choice,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_CHANGE, { detail: choice }));
}

/** Avisa cada vez que la persona acepta o rechaza. Devuelve la función para dejar de escuchar */
export function onConsentChange(cb: (choice: ConsentChoice) => void): () => void {
  const handler = (e: Event) => cb((e as CustomEvent<ConsentChoice>).detail);
  window.addEventListener(CONSENT_CHANGE, handler);
  return () => window.removeEventListener(CONSENT_CHANGE, handler);
}

/** Pide volver a mostrar el aviso (lo usa el enlace "Preferencias de cookies" del footer) */
export function openConsentPreferences(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN));
}

/** Escucha el pedido de volver a mostrar el aviso. Devuelve la función para dejar de escuchar */
export function onConsentOpen(cb: () => void): () => void {
  window.addEventListener(CONSENT_OPEN, cb);
  return () => window.removeEventListener(CONSENT_OPEN, cb);
}

/* ── Eventos ──────────────────────────────────────────────────────────────── */

function isGtagReady(): boolean {
  return typeof window !== "undefined" && typeof window.gtag === "function";
}

/** Dispara un evento de GA4. Los parámetros undefined no se envían */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (!isGtagReady()) return;
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) if (v !== undefined) clean[k] = v;
  window.gtag("event", name, clean);
}

/** page_view de la app de una sola página: se manda en cada cambio de ruta (index.html no lo manda solo) */
export function trackPageView(path: string): void {
  trackEvent("page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
