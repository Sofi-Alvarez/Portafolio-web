import { motion } from "motion/react";
import { useA11y } from "../contexts/AccessibilityContext";
import { Linkedin } from "lucide-react";
import { useRef } from "react";
import { StarTrekBackground } from "./ui/StarTrekBackground";
import { useTheme } from "../contexts/ThemeContext";

const LINKEDIN = "https://www.linkedin.com/in/sof%C3%ADa-%C3%A1lvarez-20/";
const EMAIL = "alvarez.sofib@gmail.com";
const CV = "/CV_Sofia_Alvarez_UX_UI.pdf#view=FitV";

const LINK =
  "font-semibold text-[#025959] dark:text-[#4ECFCF] underline underline-offset-4 hover:text-[#014040] dark:hover:text-[#7FDDDD] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]";

/* Contacto: un solo llamado a la acción (LinkedIn) y, con menos peso, mail y currículum */
export function Contact() {
  const { reduceMotion: reduce } = useA11y();
  const { isDark } = useTheme();
  const contentRef = useRef<HTMLDivElement>(null);
  const shade = isDark ? "2,7,7" : "232,239,239";

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: isDark ? "#041010" : "#E8EFEF" }}
    >
      {/* Solo las estrellas animadas del Hero, sin los velos (se pausa con "Reducir movimiento") */}
      <StarTrekBackground isDark={isDark} paused={reduce} focusRef={contentRef} veils={false} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(52% 60% at 50% 50%, rgba(${shade},.82), rgba(${shade},.5) 55%, transparent 100%)` }}
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center gap-6"
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1313] dark:text-white">
          Trabajemos juntos
        </h2>
        <p className="text-base text-[#364646] dark:text-[#DCE6E6] max-w-xl">
          ¿Tenés un proyecto o una búsqueda abierta? Me encantaría conocerla.
        </p>

        {/* Las estrellas convergen hacia el centro del botón: este contenedor es el foco del fondo */}
        <div ref={contentRef} className="w-full flex justify-center py-24 -my-24">
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-action="linkedin_click"
            data-ga-category="CTA"
            data-ga-label="LinkedIn Contacto"
            className="inline-flex w-full max-w-md items-center justify-center gap-2 rounded-xl px-7 py-4 text-lg font-semibold bg-[#025959] text-white hover:bg-[#014040] dark:bg-[#4ECFCF] dark:text-[#0A1313] dark:hover:bg-[#7FDDDD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
            <span>Conectar en LinkedIn</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>

        <p className="text-base text-[#364646] dark:text-[#DCE6E6]">
          o escribime a{" "}
          <a
            href={`mailto:${EMAIL}`}
            data-ga-action="email_click"
            data-ga-category="CTA"
            data-ga-label="Email Contacto"
            className={LINK}
          >
            {EMAIL}
          </a>
          {" · "}
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-action="download_cv"
            data-ga-category="CTA"
            data-ga-label="Obtener currículum"
            className={LINK}
          >
            Obtener currículum
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </p>
      </motion.div>
    </section>
  );
}
