import { ArrowUp, Download, Heart, Linkedin, Mail, MapPin } from "lucide-react";
import { Logo } from "./ui/Logo";
import { scrollBehavior } from "../utils/motion";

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

const TITLE = "mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#4D6060] dark:text-[#A9BDBD]";
const ITEM =
  "inline-flex items-center gap-2.5 min-h-11 text-[#0A1313] dark:text-white/90 hover:text-[#025959] dark:hover:text-[#4ECFCF] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]";
const ICON = "w-[18px] h-[18px] shrink-0 text-[#025959] dark:text-[#4ECFCF]";

export function Footer() {
  return (
    <footer className="relative bg-[#E8EFEF] dark:bg-[#041010] text-[#364646] dark:text-white/90 pt-14 pb-8">
      {/* Separador con Contacto: línea degradé de teal a naranja con las puntas que se pierden */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[3%] top-0 h-[3px]"
        style={{
          background: "linear-gradient(90deg, #025959, #4ECFCF 45%, #FF8300)",
          clipPath: "polygon(0 50%, 10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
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
                  <button onClick={() => scrollTo(id)} className={`${ITEM} text-left`}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <h3 className={TITLE}>Contacto</h3>
            <ul>
              <li className="inline-flex items-center gap-2.5 min-h-11 text-[#364646] dark:text-white/90">
                <MapPin className={ICON} aria-hidden="true" />
                Buenos Aires, Argentina
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={ITEM}>
                  <Mail className={ICON} aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={ITEM}>
                  <Linkedin className={ICON} aria-hidden="true" />
                  LinkedIn
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a
                  href={CV}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-action="download_cv"
                  data-ga-category="CTA"
                  data-ga-label="Obtener currículum (footer)"
                  className={ITEM}
                >
                  <Download className={ICON} aria-hidden="true" />
                  Currículum (PDF)
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Barra inferior */}
        <div className="border-t border-[#025959]/25 dark:border-white/20 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:pr-16 text-sm">
          <p className="flex flex-wrap items-center gap-x-2">
            © 2026 Sofía Álvarez. Diseñado por mí con <Heart className="w-4 h-4 fill-[#FF8300] text-[#FF8300]" aria-label="amor" /> e implementado con Claude Code
          </p>
          <button
            onClick={() => scrollTo("home")}
            className="inline-flex items-center gap-1.5 min-h-11 font-semibold text-[#025959] dark:text-[#4ECFCF] hover:underline underline-offset-4 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8300]"
          >
            Volver arriba <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
