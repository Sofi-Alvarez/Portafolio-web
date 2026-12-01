import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";
import { Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useTheme } from "../contexts/ThemeContext";
import { Logo } from "./ui/Logo";
import { scrollBehavior } from "../utils/motion";

const menuItems = [
  { label: "Inicio",      href: "#home"     },
  { label: "Proyectos",   href: "#projects" },
  { label: "Sobre mí",    href: "#about"    },
  // { label: "Valoraciones",href: "#feedback" }, // oculta hasta completar contenido
  { label: "Contacto",    href: "#contact"  },
];

/* Órbita de la sección actual: el mismo gesto del logo (una órbita inclinada con su planeta), en naranja.
   La mitad de atrás pasa por detrás de la palabra y la de adelante, más gruesa y con el planeta, por delante.
   Nace desde atrás de la palabra: arranca chica y transparente y crece hasta rodearla; el planeta aparece al final.
   Con "reducir movimiento" solo se muestra. Se dibuja con el tamaño real de la palabra (el planeta no se deforma). */
function NavOrbit({ isDark }: { isDark: boolean }) {
  const reduce = useReducedMotion();
  const anchor = useRef<HTMLSpanElement>(null);
  const [dims, setDims] = useState<{ w: number; h: number; tw: number } | null>(null);

  useLayoutEffect(() => {
    const btn = anchor.current?.parentElement;
    const label = btn?.querySelector<HTMLElement>("[data-nav-label]");
    if (btn && label) setDims({ w: btn.offsetWidth, h: btn.offsetHeight, tw: label.offsetWidth });
  }, []);

  const orange = isDark ? "#FF8300" : "#E67100";
  const planet = isDark ? "#4ECFCF" : "#025959";

  const svgProps = (z: string) => ({
    "aria-hidden": true as const,
    focusable: "false" as const,
    className: `pointer-events-none absolute left-0 top-0 overflow-visible ${z}`,
    initial: reduce ? (false as const) : { opacity: 0, scale: 0.2 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.6, transition: { duration: 0.18 } },
    transition: reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });

  if (!dims) return <span ref={anchor} aria-hidden="true" className="hidden" />;
  const { w, h, tw } = dims;
  const cx = w / 2;
  const cy = h / 2;
  const rx = tw / 2 + 18;
  const ry = 18;
  const tilt = `rotate(-7 ${cx} ${cy})`;
  return (
    <>
      <span ref={anchor} aria-hidden="true" className="hidden" />
      {/* Mitad de atrás: más fina, detrás de la palabra */}
      <motion.svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} {...svgProps("z-0")}>
        <g transform={tilt}>
          <path d={`M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`} fill="none" stroke={orange} strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
        </g>
      </motion.svg>
      {/* Mitad de adelante: más gruesa, delante, con el planeta */}
      <motion.svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} {...svgProps("z-20")}>
        <g transform={tilt}>
          <path d={`M${cx + rx} ${cy} A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`} fill="none" stroke={orange} strokeWidth="2.2" strokeLinecap="round" />
          <motion.circle
            cx={cx + rx} cy={cy} r="3" fill={planet}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={reduce ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={reduce ? { duration: 0 } : { delay: 0.3, type: "spring", stiffness: 420, damping: 16 }}
          />
        </g>
      </motion.svg>
    </>
  );
}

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
      if (e.key !== "Tab" || !drawerRef.current || !menuButtonRef.current) return;
      const focusables = [menuButtonRef.current, ...drawerRef.current.querySelectorAll<HTMLElement>("button")];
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
      <nav aria-label="Principal" className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${transparent ? "bg-transparent shadow-none" : "bg-white dark:bg-gray-800 shadow-md"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
              className="flex items-center justify-center min-w-11 h-11 rounded-lg"
              aria-label="Ir al inicio"
            >
              <Logo height={40} />
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              {menuItems.map((item) => {
                const active = activeHref === item.href;
                return (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    aria-current={active ? "location" : undefined}
                    className={`relative min-h-11 px-2 rounded-lg transition-all motion-safe:hover:scale-110 duration-200 hover:text-[#025959] dark:hover:text-[#FF8300] ${active ? "text-[#025959] dark:text-[#4ecfcf]" : "text-gray-700 dark:text-gray-200"}`}
                  >
                    <span data-nav-label className="relative z-10">{item.label}</span>
                    {/* Indicador de la sección actual: la órbita del logo alrededor de la palabra */}
                    <AnimatePresence>{active && <NavOrbit key="orbit" isDark={isDark} />}</AnimatePresence>
                  </button>
                );
              })}
            </div>

            {/* Dark/Light Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="w-11 h-11 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-gray-200" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-700" />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                ref={menuButtonRef}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700 dark:text-gray-200" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700 dark:text-gray-200" />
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
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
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
              className="fixed top-0 right-0 bottom-0 w-64 bg-white dark:bg-gray-800 shadow-xl z-50 md:hidden"
            >
              <div className="flex flex-col p-6 pt-20">
                {menuItems.map((item, index) => {
                  const active = activeHref === item.href;
                  return (
                    <motion.button
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(item.href)}
                      aria-current={active ? "location" : undefined}
                      className={`text-left py-4 text-lg border-l-4 hover:text-[#025959] dark:hover:text-[#FF8300] hover:bg-gray-50 dark:hover:bg-gray-700 px-4 rounded-lg transition-colors ${active ? "border-[#FF8300] text-[#025959] dark:text-[#4ecfcf] bg-[#025959]/5 dark:bg-[#4ecfcf]/10" : "border-transparent text-gray-700 dark:text-gray-200"}`}
                    >
                      {item.label}
                    </motion.button>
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