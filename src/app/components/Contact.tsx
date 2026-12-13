import { motion } from "motion/react";
import { useA11y } from "../contexts/AccessibilityContext";
import { Linkedin } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { skyStars } from "./Projects";
import { Button } from "./ds/Button";
import { TextLink } from "./ds/TextLink";
import { SectionTitle, SectionLead } from "./ds/SectionHeading";

const LINKEDIN = "https://www.linkedin.com/in/sof%C3%ADa-%C3%A1lvarez-20/";
const EMAIL = "alvarez.sofib@gmail.com";
const CV = "/CV_Sofia_Alvarez_UX_UI.pdf#view=FitV";


/* Contacto: un solo llamado a la acción (LinkedIn) y, con menos peso, mail y currículum */
export function Contact() {
  const { reduceMotion: reduce } = useA11y();
  const { isDark } = useTheme();

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-40 bg-page"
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
        className="relative z-(--z-content) max-w-content mx-auto px-6 lg:px-12 flex flex-col items-center text-center gap-6"
      >
        <SectionTitle>
          Trabajemos juntos
        </SectionTitle>
        <SectionLead className="max-w-xl">
          ¿Tenés un proyecto o una búsqueda abierta? Me encantaría conocerla.
        </SectionLead>

        <div className="w-full flex justify-center">
          <Button
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-action="contact_click"
            data-ga-method="linkedin"
            data-ga-category="CTA"
            data-ga-label="LinkedIn Contacto"
            size="xl"
            className="max-w-md py-4"
            fullWidth
          >
            <Linkedin className="size-(--size-icon)" aria-hidden="true" />
            <span>Conectar en LinkedIn</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </Button>
        </div>

        <p className="text-body text-ink-body flex flex-col items-center sm:block">
          <span>o escribime a{" "}</span>
          <TextLink
            href={`mailto:${EMAIL}`}
            data-ga-action="contact_click"
            data-ga-method="email"
            data-ga-category="CTA"
            data-ga-label="Email Contacto"
            className="max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
          >
            {EMAIL}
          </TextLink>
          <span aria-hidden="true" className="hidden sm:inline">{" · "}</span>
          <TextLink
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-action="cv_download"
            data-ga-category="CTA"
            data-ga-label="Obtener currículum"
            className="max-sm:inline-flex max-sm:min-h-11 max-sm:items-center"
          >
            Obtener currículum
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </TextLink>
        </p>
      </motion.div>
    </section>
  );
}
