import { motion } from "motion/react";
import { useA11y } from "../contexts/AccessibilityContext";
import { Linkedin } from "lucide-react";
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
  const rgb = isDark ? "78,207,207" : "2,89,89";

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: isDark ? "#041010" : "#E8EFEF" }}
    >
      {/* Separador con la sección anterior: línea degradé de teal a naranja */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: "linear-gradient(90deg, #025959, #4ECFCF 45%, #FF8300)" }}
      />
      {/* Horizonte: arco grande de velo bajo la sección, como el borde de un planeta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-620px] h-[700px] w-[190%] rounded-[50%]"
        style={{
          background: `radial-gradient(closest-side, rgba(${rgb},.30), rgba(${rgb},.10) 72%, transparent)`,
          borderTop: `2px solid rgba(${rgb},${isDark ? 0.55 : 0.45})`,
          boxShadow: `0 -10px 50px rgba(${rgb},.25)`,
        }}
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
