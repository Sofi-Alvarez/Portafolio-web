import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ds/Button";
import { useTheme } from "../contexts/ThemeContext";
import { Logo } from "./ui/Logo";
import { scrollBehavior } from "../utils/motion";

const MotionButton = motion.create(Button);

const menuItems: { label: string; href: string; cta?: boolean }[] = [
  { label: "Inicio",          href: "#home"            },
  { label: "Proyectos",       href: "#projects"        },
  { label: "Sobre mí",        href: "#about"           },
  { label: "Recomendaciones", href: "#recommendations" },
  // { label: "Valoraciones",href: "#feedback" }, // oculta hasta completar contenido
  { label: "Contacto",        href: "#contact", cta: true }, // llamado a la acción principal
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  /* Sección visible: es la última cuyo borde superior ya pasó por debajo de la barra */
  const [activeHref, setActiveHref] = useState(menuItems[0].href);
  const { isDark, toggleTheme } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  /* En la home, arriba de todo la barra es transparente y deja ver el fondo animado del hero */
  const { pathname } = useLocation();
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const transparent = pathname === "/" && atTop;

  useEffect(() => {
    if (pathname !== "/") return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      let current = menuItems[0].href;
      for (const item of menuItems) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= 120) current = item.href;
      }
      /* Al llegar al final de la página, la última sección queda marcada aunque sea corta */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = menuItems[menuItems.length - 1].href;
      }
      setActiveHref(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  /* Drawer mobile: foco al primer ítem, Escape cierra, Tab queda dentro del menú */
  useEffect(() => {
    if (!isMenuOpen) return;
    drawerRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusables = Array.from(drawerRef.current.querySelectorAll<HTMLElement>("button"));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: scrollBehavior() });
      setIsMenuOpen(false);
      /* Mover el foco a la sección para que teclado y lector de pantalla sigan el salto */
      if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
      (element as HTMLElement).focus({ preventScroll: true });
    }
  };

  return (
    <>
      <nav aria-label="Principal" className={`fixed top-0 left-0 right-0 z-(--z-nav) transition-colors duration-(--duration-base) ${transparent ? "bg-transparent shadow-none" : "bg-page shadow-md"}`}>
        <div className="max-w-content mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
              className="flex items-center justify-center min-w-11 h-11 rounded-inner"
              aria-label="Ir al inicio"
            >
              <Logo height={40} />
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              {menuItems.map((item) => {
                const active = activeHref === item.href;
                if (item.cta) {
                  return (
                    <Button
                      key={item.label}
                      size="md"
                      onClick={() => scrollToSection(item.href)}
                      aria-current={active ? "location" : undefined}
                      className={active ? "ring-2 ring-brand-orange ring-offset-2 ring-offset-page" : ""}
                    >
                      {item.label}
                    </Button>
                  );
                }
                return (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    aria-current={active ? "location" : undefined}
                    className={`relative min-h-11 min-w-11 px-2 rounded-inner font-semibold transition-all motion-safe:hover:scale-110 duration-(--duration-fast) hover:text-brand-teal dark:hover:text-brand-orange ${active ? "text-link" : "text-ink-body"}`}
                  >
                    {item.label}
                    {/* Indicador de la sección actual */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-2 right-2 bottom-1.5 h-0.5 rounded-control bg-brand-orange origin-left transition-transform duration-(--duration-base) ${active ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Dark/Light Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="w-11 h-11 flex items-center justify-center rounded-inner hover:bg-tint transition-colors"
                aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-ink-body" />
                ) : (
                  <Moon className="w-5 h-5 text-ink-body" />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                ref={menuButtonRef}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden w-11 h-11 flex items-center justify-center rounded-inner hover:bg-tint transition-colors"
                aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-ink-body" />
                ) : (
                  <Menu className="w-6 h-6 text-ink-body" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-scrim z-(--z-overlay) md:hidden"
            />

            {/* Drawer */}
            <motion.div
              ref={drawerRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menú"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-64 bg-page shadow-xl z-(--z-nav) md:hidden"
            >
              {/* El panel tapa el botón de la barra: este cierra el menú desde la misma posición */}
              <button
                type="button"
                onClick={() => { setIsMenuOpen(false); menuButtonRef.current?.focus(); }}
                aria-label="Cerrar menú"
                className="absolute top-2.5 right-6 w-11 h-11 flex items-center justify-center rounded-inner hover:bg-tint transition-colors"
              >
                <X className="w-6 h-6 text-ink-body" aria-hidden="true" />
              </button>
              <div className="flex flex-col p-6 pt-20">
                {menuItems.map((item, index) => {
                  const active = activeHref === item.href;
                  return (
                    item.cta ? (
                      <MotionButton
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        size="xl"
                        fullWidth
                        onClick={() => scrollToSection(item.href)}
                        aria-current={active ? "location" : undefined}
                        className={`mt-4 py-3 ${active ? "ring-2 ring-brand-orange ring-offset-2 ring-offset-page" : ""}`}
                      >
                        {item.label}
                      </MotionButton>
                    ) : (
                      <motion.button
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => scrollToSection(item.href)}
                        aria-current={active ? "location" : undefined}
                        className={`text-left py-4 text-body-lg font-semibold border-l-4 hover:text-brand-teal dark:hover:text-brand-orange hover:bg-tint dark:hover:bg-tint px-4 rounded-inner transition-colors ${active ? "border-brand-orange text-link bg-action/5 dark:bg-action/10" : "border-transparent text-ink-body"}`}
                      >
                        {item.label}
                      </motion.button>
                    )
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}