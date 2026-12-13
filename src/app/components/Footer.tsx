import { ArrowUp, Download, Heart, Linkedin, Mail, MapPin } from "lucide-react";
import { Logo } from "./ui/Logo";
import { scrollBehavior } from "../utils/motion";
import { TextLink } from "./ds/TextLink";
import { Container } from "./ds/Container";
import { openConsentPreferences } from "../../utils/analytics";

const LINKS = [
  { label: "Inicio",    id: "home"     },
  { label: "Proyectos", id: "projects" },
  { label: "Sobre mí",  id: "about"    },
  { label: "Recomendaciones", id: "recommendations" },
  // { label: "Valoraciones", id: "feedback" }, // oculta hasta completar contenido
  { label: "Contacto",  id: "contact"  },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  /* Mover el foco a la sección para que teclado y lector de pantalla sigan el salto */
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

const LINKEDIN = "https://www.linkedin.com/in/sof%C3%ADa-%C3%A1lvarez-20/";
const EMAIL = "alvarez.sofib@gmail.com";
const CV = "/CV_Sofia_Alvarez_UX_UI.pdf#view=FitV";

const TITLE = "mb-3 eyebrow text-ink-muted";
const ICON = "w-[18px] h-[18px] shrink-0 text-link";

export function Footer() {
  return (
    <footer className="relative bg-page text-ink-body pt-14 pb-8">
      {/* Separador con Contacto: línea degradé de teal a naranja con las puntas que se pierden */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[3%] top-0 h-[3px] bg-brand-line"
        style={{
          clipPath: "polygon(0 50%, 10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%)",
        }}
      />
      <Container>
        <div className="grid md:grid-cols-[1.4fr_1fr_1.2fr] gap-10 mb-10">

          {/* Marca */}
          <div>
            <Logo height={48} title="Sofía Álvarez" className="mb-4" />
            <p className="max-w-[34ch]">
              Product Designer &amp; UX/UI. Investigo, diseño y llevo productos a producción.
            </p>
          </div>

          {/* Navegar */}
          <nav aria-label="Enlaces del sitio">
            <h3 className={TITLE}>Navegar</h3>
            <ul>
              {LINKS.map(({ label, id }) => (
                <li key={id}>
                  <TextLink variant="neutral" className="inline-flex items-center gap-2.5 min-h-11 min-w-11 font-normal text-left" onClick={() => scrollTo(id)}>
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <h3 className={TITLE}>Contacto</h3>
            <ul>
              <li className="inline-flex items-center gap-2.5 min-h-11 text-ink-body">
                <MapPin className={ICON} aria-hidden="true" />
                Buenos Aires, Argentina
              </li>
              <li>
                <TextLink variant="neutral" className="inline-flex items-center gap-2.5 min-h-11 min-w-11 font-normal" href={`mailto:${EMAIL}`}>
                  <Mail className={ICON} aria-hidden="true" />
                  {EMAIL}
                </TextLink>
              </li>
              <li>
                <TextLink variant="neutral" className="inline-flex items-center gap-2.5 min-h-11 min-w-11 font-normal" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  <Linkedin className={ICON} aria-hidden="true" />
                  LinkedIn
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </TextLink>
              </li>
              <li>
                <TextLink
                  variant="neutral"
                  className="inline-flex items-center gap-2.5 min-h-11 min-w-11 font-normal"
                  href={CV}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-action="cv_download"
                  data-ga-category="CTA"
                  data-ga-label="Obtener currículum (footer)"
                >
                  <Download className={ICON} aria-hidden="true" />
                  Currículum (PDF)
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </TextLink>
              </li>
            </ul>
          </div>

        </div>

        {/* Barra inferior */}
        <div className="border-t border-brand-teal/25 dark:border-white/20 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:pr-16 text-caption">
          <p className="flex flex-wrap items-center gap-x-2">
            © 2026 Sofía Álvarez. Diseñado por mí con <Heart className="size-(--size-icon-sm) fill-brand-orange text-brand-orange" aria-label="amor" /> e implementado con Claude Code
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            <TextLink variant="neutral" className="inline-flex items-center min-h-11 font-normal" onClick={openConsentPreferences}>
              Preferencias de cookies
            </TextLink>
            <TextLink className="inline-flex items-center gap-1.5 min-h-11" onClick={() => scrollTo("home")}>
              Volver arriba <ArrowUp className="size-(--size-icon-sm)" aria-hidden="true" />
            </TextLink>
          </div>
        </div>
      </Container>
    </footer>
  );
}
