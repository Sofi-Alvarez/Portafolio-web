/* ─── useAnalytics ───────────────────────────────────────────────────────────
   Se llama una vez en la raíz de la app. Mide:
     • page_view en cada cambio de ruta
     • scroll_depth (25 / 50 / 75 / 90 %) y case_read (75 % en un caso de estudio)
     • section_view y section_time: qué secciones se vieron y cuánto tiempo estuvieron a la vista
     • clics: los que llevan [data-ga-action] y los enlaces externos
   Los eventos de interacción puntuales (proyecto abierto, etapa, tema, accesibilidad)
   se disparan desde cada componente con trackEvent. Taxonomía completa: docs/analytics.md.
   ─────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { trackEvent, trackPageView, type EventParams } from "../utils/analytics";

/** Una sección cuenta como "a la vista" si se ve al menos la mitad de ella o la mitad de la pantalla */
const VISIBLE_SHARE = 0.5;
/** No se informa un tramo de menos de este tiempo (se acumula hasta llegar) */
const MIN_REPORT_MS = 1000;
/** Espera antes de buscar secciones tras un cambio de ruta (deja terminar la salida de la página anterior) */
const SCAN_DELAY_MS = 600;
const SCROLL_STEPS = [25, 50, 75, 90];
const CASE_READ_PERCENT = 75;

const caseIdOf = (pathname: string) => pathname.replace(/^\/case-study\/\+?/, "");
const isCasePath = (pathname: string) => pathname.startsWith("/case-study/");
const sectionIdOf = (el: Element) => (el.tagName === "FOOTER" ? "footer" : el.id);

/* ── Tiempo visible de la página (pestaña activa) ─────────────────────────── */
function usePageVisibleMs() {
  const acc = useRef(0);
  const since = useRef<number | null>(null);
  useEffect(() => {
    const sync = () => {
      const now = performance.now();
      if (document.visibilityState === "visible") since.current = now;
      else if (since.current !== null) {
        acc.current += now - since.current;
        since.current = null;
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return () => acc.current + (since.current !== null ? performance.now() - since.current : 0);
}

/* ── Tiempo por sección ───────────────────────────────────────────────────── */
function useSectionTiming(pathname: string) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const pagePath = pathname;
    const pageLocation = window.location.href;
    const stats = new Map<Element, { visible: number; need: number }>();
    const seen = new Set<string>();
    const pending = new Map<string, number>(); // id → ms acumulados sin informar
    const observed = new Set<Element>();
    let current: string | null = null;
    let since: number | null = null;
    let ready = false;

    const report = (id: string) => {
      const ms = pending.get(id) ?? 0;
      if (ms < MIN_REPORT_MS) return;
      pending.set(id, 0);
      trackEvent("section_time", {
        section_id: id,
        visible_seconds: Math.round(ms / 100) / 10,
        page_path: pagePath,
        page_location: pageLocation,
        transport_type: "beacon",
      });
    };

    /** Suma lo que lleva la sección actual (sin cambiarla) */
    const accrue = () => {
      if (current === null || since === null) return;
      const now = performance.now();
      pending.set(current, (pending.get(current) ?? 0) + (now - since));
      since = now;
    };

    const flushAll = () => {
      accrue();
      pending.forEach((_, id) => report(id));
    };

    const setCurrent = (id: string | null) => {
      if (id === current) return;
      if (current !== null) {
        accrue();
        report(current);
      }
      current = id;
      since = id !== null && document.visibilityState === "visible" ? performance.now() : null;
      if (id !== null && !seen.has(id)) {
        seen.add(id);
        trackEvent("section_view", { section_id: id, page_path: pagePath, page_location: pageLocation });
      }
    };

    const evaluate = () => {
      let best: string | null = null;
      let bestVisible = 0;
      stats.forEach((s, el) => {
        if (s.need > 0 && s.visible >= s.need && s.visible > bestVisible) {
          best = sectionIdOf(el);
          bestVisible = s.visible;
        }
      });
      setCurrent(best);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const vh = e.rootBounds?.height ?? window.innerHeight;
          stats.set(e.target, {
            visible: e.isIntersecting ? e.intersectionRect.height : 0,
            need: VISIBLE_SHARE * Math.min(e.boundingClientRect.height, vh),
          });
        }
        evaluate();
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );

    const scan = () => {
      document.querySelectorAll("section[id], footer").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      });
      observed.forEach((el) => {
        if (!el.isConnected) {
          io.unobserve(el);
          observed.delete(el);
          stats.delete(el);
        }
      });
    };

    let debounce: number | undefined;
    const mo = new MutationObserver(() => {
      if (!ready) return;
      window.clearTimeout(debounce);
      debounce = window.setTimeout(scan, 200);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    const start = window.setTimeout(() => {
      ready = true;
      scan();
    }, SCAN_DELAY_MS);

    /* Al esconder la pestaña o irse de la página se informa todo lo acumulado */
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        flushAll();
        since = null;
      } else if (current !== null) {
        since = performance.now();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flushAll);

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(debounce);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flushAll);
      mo.disconnect();
      io.disconnect();
      flushAll();
    };
  }, [pathname]);
}

/* ── Clics ────────────────────────────────────────────────────────────────── */

/** Parámetros de un clic: data-ga-label y data-ga-category, más cualquier otro data-ga-* */
function paramsFromElement(el: HTMLElement): EventParams {
  const params: EventParams = {};
  for (const [key, value] of Object.entries(el.dataset)) {
    if (!key.startsWith("ga") || key === "gaAction" || value === undefined) continue;
    const name = key.slice(2).replace(/^./, (c) => c.toLowerCase()).replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
    if (name === "label") params.link_label = value;
    else if (name === "category") params.link_category = value;
    else params[name] = value;
  }
  const section = el.closest("section[id], footer");
  if (section) params.page_section = sectionIdOf(section);

  const anchor = el.closest<HTMLAnchorElement>("a[href]");
  if (anchor) Object.assign(params, linkParams(anchor));
  return params;
}

/** URL sin query ni hash. Los mailto y tel no mandan la dirección ni el número */
function linkParams(a: HTMLAnchorElement): EventParams {
  let url: URL;
  try {
    url = new URL(a.href, window.location.href);
  } catch {
    return {};
  }
  if (url.protocol === "mailto:" || url.protocol === "tel:") {
    return { link_domain: url.protocol.slice(0, -1), outbound: true };
  }
  return {
    link_url: url.origin + url.pathname,
    link_domain: url.hostname,
    outbound: url.host !== window.location.host,
  };
}

export function useAnalytics(): void {
  const { pathname } = useLocation();
  const pageVisibleMs = usePageVisibleMs();
  const lastPage = useRef<string | null>(null);

  /* ── Páginas vistas ─────────────────────────────────────────────────────── */
  useEffect(() => {
    if (lastPage.current === pathname) return;
    lastPage.current = pathname;
    trackPageView(pathname);
  }, [pathname]);

  /* ── Profundidad de scroll y lectura de un caso ─────────────────────────── */
  useEffect(() => {
    const reached = new Set<number>();
    let caseRead = false;

    function onScroll() {
      const pct = Math.round(((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100);
      for (const step of SCROLL_STEPS) {
        if (pct >= step && !reached.has(step)) {
          reached.add(step);
          trackEvent("scroll_depth", { percent_scrolled: step });
        }
      }
      if (isCasePath(pathname) && !caseRead && pct >= CASE_READ_PERCENT) {
        caseRead = true;
        trackEvent("case_read", {
          case_id: caseIdOf(pathname),
          percent_scrolled: CASE_READ_PERCENT,
          read_seconds: Math.round(pageVisibleMs() / 1000),
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Tiempo por sección ─────────────────────────────────────────────────── */
  useSectionTiming(pathname);

  /* ── Clics: [data-ga-action] y enlaces externos ─────────────────────────── */
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target?.closest) return;

      const tagged = target.closest<HTMLElement>("[data-ga-action]");
      if (tagged) {
        trackEvent(tagged.dataset.gaAction ?? "click", paramsFromElement(tagged));
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const link = linkParams(anchor);
      if (link.outbound && link.link_domain !== "mailto" && link.link_domain !== "tel") {
        const section = anchor.closest("section[id], footer");
        trackEvent("outbound_click", { ...link, page_section: section ? sectionIdOf(section) : undefined });
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
