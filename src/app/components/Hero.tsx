import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Pause, Play } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useA11y } from "../contexts/AccessibilityContext";
import { scrollBehavior } from "../utils/motion";
import { StarTrekBackground } from "./ui/StarTrekBackground";

/* Si la persona pidió reducir el movimiento, el fondo arranca en pausa (puede reanudarlo con el botón) */
const prefersReducedMotion = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function Hero() {
  const { isDark } = useTheme();
  /* El fondo es animado de forma continua: se puede pausar (WCAG 2.2.2) */
  const { reduceMotion } = useA11y();
  const [paused, setPaused] = useState(prefersReducedMotion);
  useEffect(() => { if (reduceMotion) setPaused(true); }, [reduceMotion]);
  const contentRef = useRef<HTMLDivElement>(null);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: scrollBehavior() });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };

  /* Fondo: papel gris frío en claro, casi negro en oscuro (la sección de proyectos usa el color del final) */
  const bgStyle: React.CSSProperties = {
    background: isDark
      ? "linear-gradient(180deg, #020707, #041010)"
      : "linear-gradient(180deg, #F6F9F9, #E8EFEF)",
  };
  /* Sombra suave detrás del texto para sostener el contraste sobre estrellas y velos */
  const shadeRgb = isDark ? "2,7,7" : "246,249,249";
  const textShadow = isDark ? "0 2px 22px rgba(0,0,0,.75)" : undefined;

  return (
    <section
      id="home"
      aria-label="Presentación"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36 sm:pt-40 pb-32"
      style={bgStyle}
    >
      {/* ── Estrellas y velos (canvas) ── */}
      <StarTrekBackground isDark={isDark} paused={paused} focusRef={contentRef} drop />

      {/* ── Sombra detrás del texto ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(52% 46% at 50% 50%, rgba(${shadeRgb},.82), rgba(${shadeRgb},.5) 55%, transparent 100%)`,
        }}
      />

      {/* ── Hero content ── */}
      <div ref={contentRef} className="relative z-10 mx-auto max-w-5xl px-6 text-center">

        {/* Greeting */}
        <motion.p
          data-veil-shield
          className="text-xl sm:text-2xl text-[#364646] dark:text-[#DCE6E6]"
          style={{ textShadow }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Hola, soy{" "}
          <span className="font-bold text-[#025959] dark:text-[#4ecfcf]">
            ¡Sofía!
          </span>
        </motion.p>

        {/* H1 */}
        <motion.h1
          data-veil-shield
          className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] text-[#0A1313] dark:text-white"
          style={{ textShadow }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[#025959] dark:text-[#4ecfcf]">Product Designer</span>{" "}
          <span className="text-[#364646] dark:text-white">&amp;</span>
          <br />
          <span className="text-[#D96500] dark:text-[#FF8300]">UX/UI</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          data-veil-shield
          className="mt-8 mx-auto max-w-2xl text-base text-[#364646] dark:text-[#DCE6E6] leading-relaxed"
          style={{ textShadow }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Investigo, diseño y llevo productos a producción combinando UX
          Research, testeo con usuarios, accesibilidad (WCAG) y AI-assisted
          development, para resolver problemas reales de las personas y del
          negocio.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="mt-10 flex flex-row items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Colores solo con clases (light/dark/hover): motion cachea los valores animados y se quedaba con los del tema anterior */}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full px-5 py-3.5 text-[15px] sm:px-8 sm:py-4 sm:text-lg whitespace-nowrap font-semibold transition-[background-color,box-shadow] focus:outline-none focus:ring-2 focus:ring-[#FF8300] focus:ring-offset-2 focus:ring-offset-transparent bg-[#025959] text-white shadow-[0_10px_28px_rgba(2,89,89,0.30)] hover:bg-[#037070] hover:shadow-[0_14px_32px_rgba(2,89,89,0.40)] dark:bg-[#4ecfcf] dark:text-[#062020] dark:shadow-[0_10px_28px_rgba(78,207,207,0.25)] dark:hover:bg-[#7ae0e0] dark:hover:shadow-[0_14px_32px_rgba(78,207,207,0.35)]"
            onClick={() => goTo("contact")}
            data-ga-action="cta_click"
            data-ga-category="CTA"
            data-ga-label="Hablemos Hero"
          >
            Hablemos
          </motion.button>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full border-2 px-5 py-3.5 text-[15px] sm:px-8 sm:py-4 sm:text-lg whitespace-nowrap font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8300] focus:ring-offset-2 focus:ring-offset-transparent bg-[#F6F9F9]/20 dark:bg-[#020707]/20 text-[#025959] dark:text-[#4ecfcf] border-[#025959] dark:border-[#4ecfcf] hover:bg-[#025959]/10 dark:hover:bg-[#4ecfcf]/10"
            onClick={() => goTo("projects")}
            data-ga-action="cta_click"
            data-ga-category="CTA"
            data-ga-label="Ver Proyectos Hero"
          >
            Ver proyectos
          </motion.button>
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-hidden="true"
      >
        <motion.div
          animate={paused ? { y: 0 } : { y: [0, 8, 0] }}
          transition={paused ? { duration: 0.2 } : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-[#025959]/70 dark:text-[#4ecfcf]/70" />
        </motion.div>
      </motion.div>

      {/* ── Pausar animaciones decorativas ── */}
      <button
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Reanudar animaciones de fondo" : "Pausar animaciones de fondo"}
        className="absolute bottom-6 right-6 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white/80 dark:bg-gray-900/70 border border-[#025959]/25 dark:border-[#4ecfcf]/30 text-[#025959] dark:text-[#4ecfcf] backdrop-blur-sm hover:bg-white dark:hover:bg-gray-900 transition-colors"
      >
        {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
      </button>
    </section>
  );
}
