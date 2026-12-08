import { Heart } from "lucide-react";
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

export function Footer() {
  return (
    <footer className="relative bg-[#E8EFEF] dark:bg-[#041010] text-[#0A1313] dark:text-white py-12">
      {/* Separador con Contacto: línea degradé de teal a naranja */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[3%] top-0 h-[3px]"
        style={{
          background: "linear-gradient(90deg, #025959, #4ECFCF 45%, #FF8300)",
          /* puntas que se afinan hasta perderse en cada extremo */
          clipPath: "polygon(0 50%, 10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">

          {/* Brand */}
          <div>
            <Logo height={48} title="Sofía Álvarez" className="mb-4" />
            <p className="text-[#364646] dark:text-white/90">
              Llevo productos de la investigación al código funcionando.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Enlaces rápidos</h3>
            <ul>
              {LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className="min-h-11 text-[#364646] hover:text-[#0A1313] dark:text-white/90 dark:hover:text-white transition-colors text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-4">Contacto</h3>
            <ul className="space-y-2 text-[#364646] dark:text-white/90">
              <li>Buenos Aires, Argentina</li>
              <li>
                <a href="mailto:alvarez.sofib@gmail.com" className="inline-flex items-center min-h-11 hover:text-[#0A1313] dark:hover:text-white underline-offset-4 hover:underline transition-colors">
                  alvarez.sofib@gmail.com
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/sof%C3%ADa-%C3%A1lvarez-20/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-[#364646] hover:text-[#0A1313] dark:text-white/90 dark:hover:text-white transition-colors">
                  LinkedIn
                <span className="sr-only"> (se abre en una pestaña nueva)</span></a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-[#025959]/25 dark:border-white/20 pt-8 text-center text-[#364646] dark:text-white/90">
          <p className="flex items-center justify-center gap-2">
            © 2026 Sofía Álvarez. Diseñado por mí con <Heart className="w-4 h-4 fill-[#FF8300] text-[#FF8300]" aria-label="amor" /> e implementado con Claude Code
          </p>
        </div>
      </div>
    </footer>
  );
}
