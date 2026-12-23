/**
 * CaseStudyMenuNav — navegación compartida por todos los casos de estudio.
 *  - Barra fija: «Volver al inicio» a la izquierda y cambio de tema a la derecha (navegación principal).
 *  - Desde 1280 px, índice lateral compacto a la izquierda, a partir de la primera sección (CaseRail).
 *  - Por debajo, el índice en un sheet lateral.
 *  - Barra de progreso de lectura (decorativa: el avance no se comunica solo con ella).
 *
 * Solo usa tokens del sistema (ink, page, action, line…). El color propio de cada caso ya no se
 * aplica a la interfaz; las props de color se aceptan por compatibilidad y se ignoran.
 */
import { ElementType, useEffect, useState, type CSSProperties } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowLeft, ArrowUp, Moon, Sun, X, Menu } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { Button } from "../ds/Button";
import { IconButton } from "../ds/IconButton";
import { DrawerItem } from "../ds/DrawerItem";
import { scrollBehavior } from "../../utils/motion";
import { useDialogFocus } from "../../utils/useDialogFocus";

export interface CaseStudyIndexSection {
  id: string;
  label: string;
  Icon: ElementType;
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

/* ─── Índice lateral (desktop) ──
   Aparece al pasar la portada. Compacto: la sección actual y dos hacia cada lado; con el mouse o el foco
   encima se despliega entero, sin que la sección actual se mueva de lugar.
   Usa tokens neutros del sistema (no los del tema del caso), así sirve para cualquiera. */
const RAIL_ROW = 2; // rem: alto de cada fila

function CaseRail({ sections, activeId }: { sections: CaseStudyIndexSection[]; activeId: string }) {
  const active = Math.max(0, sections.findIndex((s) => s.id === activeId));
  const vars = { "--above": `${Math.min(2, active) * RAIL_ROW}rem`, "--all": `${active * RAIL_ROW}rem` } as CSSProperties;
  return (
    <nav aria-label="Índice del caso" style={vars}
      className={`case-rail-nav group fixed left-4 z-(--z-overlay) hidden w-40 xl:block top-[max(6rem,calc(50vh-var(--above)))] hover:top-[max(6rem,calc(50vh-var(--all)))] focus-within:top-[max(6rem,calc(50vh-var(--all)))] transition-[top,opacity,visibility] duration-(--duration-base) motion-reduce:transition-none ${
        active === 0 ? "invisible opacity-0" : "visible opacity-100"}`}>
      <ul className="rounded-card border border-divider bg-surface p-1 shadow-md">
        {sections.map((s, i) => {
          const d = Math.abs(i - active);
          return (
            <li key={s.id} className={`overflow-hidden transition-[max-height,opacity] duration-(--duration-base) motion-reduce:transition-none ${
              d <= 2 ? "max-h-8" : "max-h-0 opacity-0 group-hover:max-h-8 group-hover:opacity-100 group-focus-within:max-h-8 group-focus-within:opacity-100"}`}>
              <button type="button" onClick={() => scrollTo(s.id)} aria-current={d === 0 ? "location" : undefined}
                className={`focus-ring flex h-8 w-full items-center rounded-inner border-l-2 px-3 text-left text-caption hover:bg-tint hover:text-ink ${
                  d === 0 ? "border-action bg-tint font-semibold text-ink" : "border-transparent text-ink-muted"} ${
                  d === 2 ? "opacity-80 group-hover:opacity-100" : ""}`}>
                {s.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ─── Barra de progreso de lectura ── */
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const h = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0);
    };
    h();
    window.addEventListener("scroll", h, { passive: true });
    window.addEventListener("resize", h);
    return () => { window.removeEventListener("scroll", h); window.removeEventListener("resize", h); };
  }, []);
  return (
    <div aria-hidden="true" className="absolute left-0 right-0 bottom-0 h-[3px] bg-divider overflow-hidden">
      <div className="h-full bg-action" style={{ width: `${progress}%` }} />
    </div>
  );
}

/* ─── Menú lateral: sheet con 2 niveles de jerarquía ── */
function IndexSheet({ open, onClose, activeId, title, sections }: {
  open: boolean; onClose: () => void; activeId: string;
  title: string; sections: CaseStudyIndexSection[];
}) {
  const sheetRef = useDialogFocus<HTMLDivElement>(open, onClose);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="index-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }} className="fixed inset-0 z-(--z-overlay) bg-scrim" onClick={onClose} />
          <motion.div key="index-sheet" ref={sheetRef} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            id="case-study-menu" className="fixed top-0 right-0 bottom-0 z-(--z-nav) w-full max-w-sm bg-page shadow-xl overflow-y-auto"
            role="dialog" aria-modal="true" aria-label="Menú del caso de estudio">
            <div className="flex items-center justify-between pl-6 pr-4 h-16 border-b border-divider">
              <p className="text-body-lg font-semibold text-ink">En este caso</p>
              <IconButton label="Cerrar menú" onClick={onClose}>
                <X className="size-(--size-icon-lg) text-ink-body" aria-hidden="true" />
              </IconButton>
            </div>

            {/* Índice del caso actual */}
            <div className="p-3">
              <button type="button" onClick={() => { scrollTo(sections[0].id); onClose(); }}
                aria-current={activeId === sections[0].id ? "location" : undefined}
                className="focus-ring flex items-center justify-between w-full min-h-11 px-4 py-3 rounded-inner text-left hover:bg-tint transition-colors duration-(--duration-fast)">
                <span>
                  <span className="block text-body-lg font-semibold text-ink">{title}</span>
                  <span className="block text-caption text-ink-muted mt-0.5">Ir a la portada</span>
                </span>
                <ArrowUp aria-hidden="true" className="size-(--size-icon) text-ink-muted shrink-0" />
              </button>

              <div className="mt-1 flex flex-col">
                {sections.slice(1).map((s) => (
                  <DrawerItem key={s.id} active={activeId === s.id}
                    onClick={() => { scrollTo(s.id); onClose(); }}
                    className="flex items-center gap-3">
                    <s.Icon aria-hidden="true" className="size-(--size-icon) text-link shrink-0" />
                    {s.label}
                  </DrawerItem>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export interface CaseStudyMenuNavProps {
  /** Nombre del caso de estudio, ej. "IUPI" */
  title: string;
  /**
   * Secciones del índice. El primer elemento SIEMPRE representa la
   * portada (id de la sección hero): se muestra como encabezado del grupo.
   */
  sections: CaseStudyIndexSection[];
  /** @deprecated El color del caso ya no se aplica; se ignora. */
  primaryColor?: string;
  /** @deprecated Se ignora. */
  secondaryColor?: string;
}

export function CaseStudyMenuNav({ title, sections }: CaseStudyMenuNavProps) {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const h = () => {
      const y = window.scrollY + 110;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) current = s.id;
      }
      // Las últimas secciones no llegan arriba de la ventana: al final de la página vale la última.
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }
      setActiveId(current);
    };
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, [sections]);

  return (
    <>
      <motion.nav aria-label="Caso de estudio" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-(--z-nav) transition-colors duration-(--duration-base) ${
          scrolled ? "bg-page shadow-md" : "bg-page/90 backdrop-blur-sm"
        }`}>
        <div className="max-w-content mx-auto px-6 lg:px-12 flex items-center justify-between gap-4 h-16 lg:h-20">
          <Button variant="neutral" size="md" onClick={() => navigate("/")} className="shrink-0">
            <ArrowLeft aria-hidden="true" className="size-(--size-icon)" />
            Volver al inicio
          </Button>

          <div className="flex items-center gap-2 shrink-0">
            <IconButton label={isDark ? "Activar modo claro" : "Activar modo oscuro"} onClick={toggleTheme}>
              {isDark
                ? <Sun className="size-(--size-icon) text-ink-body" aria-hidden="true" />
                : <Moon className="size-(--size-icon) text-ink-body" aria-hidden="true" />}
            </IconButton>
            <IconButton label="Abrir menú del caso" className="xl:hidden" onClick={() => setIndexOpen(true)}
              aria-expanded={indexOpen} aria-controls="case-study-menu" aria-haspopup="dialog">
              <Menu className="size-(--size-icon-lg) text-ink-body" aria-hidden="true" />
            </IconButton>
          </div>
        </div>

        <ReadingProgressBar />
      </motion.nav>

      <CaseRail sections={sections} activeId={activeId} />

      <IndexSheet open={indexOpen} onClose={() => setIndexOpen(false)} activeId={activeId}
        title={title} sections={sections} />
    </>
  );
}
