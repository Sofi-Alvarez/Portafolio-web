import { motion } from "motion/react";
import { useA11y } from "../contexts/AccessibilityContext";
import { Linkedin } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { skyStars } from "./Projects";

const LINKEDIN = "https://www.linkedin.com/in/sof%C3%ADa-%C3%A1lvarez-20/";
const EMAIL = "alvarez.sofib@gmail.com";
const CV = "/CV_Sofia_Alvarez_UX_UI.pdf#view=FitV";

const LINK =
  "relative hit-44 font-semibold text-link underline underline-offset-4 hover:text-action-hover transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

/* Contacto: un solo llamado a la acción (LinkedIn) y, con menos peso, mail y currículum */
export function Contact() {
  const { reduceMotion: reduce } = useA11y();
  const { isDark } = useTheme();

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-40"
      style={{ backgroundColor: isDark ? "#041010" : "#E8EFEF" }}
    >
      {/* Fondo de estrellas fijas (sin animación); en claro cambian de color para notarse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: skyStars(isDark, 3) }}
      />
      {/* Halo naranja que sube desde el borde inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(75% 60% at 50% 100%, rgba(255,131,0,${isDark ? 0.24 : 0.32}), transparent 72%)` }}
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center gap-6"
      >
        <h2 className="text-stat lg:text-title font-extrabold leading-tight text-ink">
          Trabajemos juntos
        </h2>
        <p className="text-body-lg text-ink-body max-w-xl">
          ¿Tenés un proyecto o una búsqueda abierta? Me encantaría conocerla.
        </p>

        <div className="w-full flex justify-center">
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-action="linkedin_click"
            data-ga-category="CTA"
            data-ga-label="LinkedIn Contacto"
            className="inline-flex w-full max-w-md items-center justify-center gap-2 rounded-control px-7 py-4 text-body-lg font-semibold bg-action text-on-action hover:bg-action-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
            <span>Conectar en LinkedIn</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>

        <p className="text-body text-ink-body flex flex-col items-center sm:block">
          <span>o escribime a{" "}</span>
          <a
            href={`mailto:${EMAIL}`}
            data-ga-action="email_click"
            data-ga-category="CTA"
            data-ga-label="Email Contacto"
            className={`${LINK} max-sm:inline-flex max-sm:min-h-11 max-sm:items-center`}
          >
            {EMAIL}
          </a>
          <span aria-hidden="true" className="hidden sm:inline">{" · "}</span>
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-action="download_cv"
            data-ga-category="CTA"
            data-ga-label="Obtener currículum"
            className={`${LINK} max-sm:inline-flex max-sm:min-h-11 max-sm:items-center`}
          >
            Obtener currículum
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </p>
      </motion.div>
    </section>
  );
}
