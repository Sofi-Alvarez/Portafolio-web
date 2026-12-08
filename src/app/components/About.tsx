import { motion } from "motion/react";
import { useA11y } from "../contexts/AccessibilityContext";
import { useTheme } from "../contexts/ThemeContext";
import { starField } from "./Projects";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiGithub, SiVercel } from "react-icons/si";
import sofiaPhoto from "../../imports/foto_sofia.webp";
import { ToolGlyph } from "./ui/ToolGlyph";

const USEBERRY_AUTHOR = "https://www.useberry.com/blog/author/sof%C3%ADa-%C3%A1lvarez/";

/* Etiquetas que flotan alrededor de la foto (posición en % del cuadro) */
const PILLS = [
  { label: "Spec-driven development", x: 24, y: 12, delay: 0 },
  { label: "Research", x: 82, y: 30, delay: 1.2 },
  { label: "Testing", x: 16, y: 78, delay: 2.4 },
  { label: "Accesibilidad", x: 76, y: 90, delay: 0.7 },
];

type Tool = { name: string; icon?: React.ElementType; mono?: boolean };
const STACK: Tool[] = [
  { name: "Figma" },
  { name: "Claude" },
  { name: "Notion", mono: true },
  { name: "Lovable" },
  { name: "Maze", mono: true },
  { name: "Useberry" },
  { name: "Vercel", icon: SiVercel },
  { name: "GitHub", icon: SiGithub },
];

export function About() {
  const { reduceMotion: reduce } = useA11y();
  const { isDark } = useTheme();

  return (
    <section id="about" className="relative overflow-hidden py-16 md:py-24 bg-[#E8EFEF] dark:bg-[#041010]">
      {/* Cielo de estrellas fijas, el mismo de Proyectos y "Cómo encaro un proyecto" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: starField(isDark ? "255, 255, 255" : "2, 89, 89"), opacity: isDark ? 0.7 : 0.5 }}
      />

      {/* Empalme con "Cómo encaro un proyecto": arranca con el mismo verde con el que termina esa sección y se funde */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[160px]"
        style={{
          background: `linear-gradient(to bottom, ${
            isDark ? "color-mix(in srgb, rgb(78 207 207) 24%, #041010)" : "color-mix(in srgb, rgb(2 89 89) 34%, #E8EFEF)"
          }, transparent)`,
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-[5fr_6fr] gap-12 md:gap-16 items-center">
          {/* Izquierda: foto con halo + etiquetas flotantes, y contacto */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-[380px] md:max-w-[460px]"
          >
            <div className="relative aspect-square">
              <VeilsHalo />
              <div className="absolute inset-[27%] rounded-full overflow-hidden border-4 border-white dark:border-[#101C1C] shadow-lg">
                <img
                  loading="lazy"
                  decoding="async"
                  src={sofiaPhoto}
                  alt="Sofía Álvarez"
                  className="w-full h-full object-cover"
                />
              </div>
              <ul aria-label="Enfoques" className="m-0 p-0 list-none">
                {PILLS.map((p) => (
                  <li
                    key={p.label}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    <motion.span
                      animate={reduce ? undefined : { y: [0, -9, 0, 9, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
                      className="block whitespace-nowrap px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#0A1313] dark:text-white bg-white dark:bg-[#101C1C] border border-[rgba(2,89,89,.35)] dark:border-[rgba(78,207,207,.40)] shadow-md"
                    >
                      {p.label}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Derecha: texto y stack */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1313] dark:text-white mb-6">
              Sobre mí
            </h2>
            <p className="text-base text-[#364646] dark:text-[#DCE6E6] leading-relaxed mb-4">
              Diseño productos digitales end-to-end y los llevo a producción combinando
              spec-driven development, accesibilidad (WCAG) y research. Traduzco una visión de
              producto en una especificación precisa y, con eso, dirijo el desarrollo con Claude
              Code. Las decisiones de diseño las tomo yo y las valido con research y testeo con
              usuarios.
            </p>
            <p className="text-base text-[#364646] dark:text-[#DCE6E6] leading-relaxed mb-8">
              Mi diferencial está en cómo conecto el producto con mi flujo de trabajo con IA sin
              perder de vista la accesibilidad. Trabajé como profesora con personas con
              discapacidad cognitiva y esa experiencia de primera mano me dio una mirada más
              empática para diseñar experiencias digitales accesibles (
              <strong className="text-[#025959] dark:text-[#4ECFCF]">WCAG</strong>) para la mayor
              cantidad de personas posible.
            </p>

            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#025959] dark:text-[#4ECFCF] mb-3">
              Mi stack
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {STACK.map((t) => (
                <li
                  key={t.name}
                  className="inline-flex items-center gap-2 pl-2.5 pr-3.5 py-2 rounded-full bg-white dark:bg-[#101C1C] border border-[rgba(2,89,89,.24)] dark:border-[rgba(78,207,207,.30)] text-[#0A1313] dark:text-white font-medium"
                >
                  {t.icon ? (
                    <t.icon aria-hidden="true" focusable="false" className="w-5 h-5" />
                  ) : (
                    <ToolGlyph
                      name={t.name}
                      className="w-5 h-5"
                      color={t.mono ? "currentColor" : undefined}
                    />
                  )}
                  {t.name}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Publicación en Useberry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden mt-14 md:mt-16 flex flex-wrap items-center gap-x-5 gap-y-4 rounded-2xl p-5 md:px-7 md:py-6 text-white border border-white/20 bg-[radial-gradient(75%_230%_at_100%_0%,#139E9E_0%,#139E9E_25%,#0A7A7A_58%,#025959_100%)] dark:bg-[radial-gradient(75%_230%_at_100%_0%,#C25E00_0%,#C25E00_25%,#A34900_58%,#7A3500_100%)]"
        >
          <span className="shrink-0 rounded-[10px] bg-white p-[3px]">
            <ToolGlyph name="Useberry" className="w-9 h-9 block" />
          </span>
          <p className="flex-1 basis-64 min-w-0 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-white/85">
              Publicada en Useberry
            </span>
            <span className="text-lg md:text-xl font-bold leading-snug">
              Cómo usé Useberry e IA para construir una app de finanzas
            </span>
            <span className="text-white/90">10 min de lectura</span>
          </p>
          <a
            href={USEBERRY_AUTHOR}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-action="useberry_article_click"
            data-ga-category="CTA"
            data-ga-label="Useberry Sobre mí"
            className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-white text-[#025959] hover:bg-[#F0F7F7] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Leer el artículo
            <ArrowUpRight aria-hidden="true" className="w-[18px] h-[18px]" />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* Halo decorativo: dos anillos de curvas finas (naranja y teal) que se pliegan solas.
   Es un canvas aria-hidden; con "reducir movimiento" se dibuja una sola vez, quieto,
   y la animación se detiene cuando la sección no está en pantalla. */
const HARMONICS = [
  { m: 2, a: 0.055, s: 0.55, p: 0, d: 0.045 },
  { m: 3, a: 0.04, s: -0.8, p: 1.3, d: -0.06 },
  { m: 5, a: 0.022, s: 1.05, p: 2.2, d: 0.09 },
  { m: 7, a: 0.012, s: -1.4, p: 0.6, d: 0.12 },
];
const RINGS = [
  { light: "#FF8300", dark: "#FF8300", fill: "255,131,0", n: 10, ph: 0, R: 0.36 },
  { light: "#025959", dark: "#4ECFCF", fill: "78,207,207", n: 10, ph: 2.4, R: 0.34 },
];

function VeilsHalo() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { reduceMotion } = useA11y();

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const reduce = reduceMotion;
    let W = 0;
    let t = 0;
    let raf = 0;
    let running = false;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      cv.width = W * dpr;
      cv.height = W * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    };

    const render = () => {
      const dark = document.documentElement.classList.contains("dark");
      const c = W / 2;
      const N = 130;
      g.clearRect(0, 0, W, W);
      g.globalCompositeOperation = dark ? "lighter" : "source-over";
      g.lineJoin = "round";
      for (const ring of RINGS) {
        for (let k = 0; k < ring.n; k++) {
          const f = k / ring.n;
          const ox: number[] = [];
          const oy: number[] = [];
          const ix: number[] = [];
          const iy: number[] = [];
          for (let i = 0; i <= N; i++) {
            const th = (i / N) * Math.PI * 2;
            let s = 0;
            for (const h of HARMONICS) {
              s += h.a * (0.45 + f) * Math.sin(h.m * th + h.p + ring.ph + t * h.s + k * h.d * 3);
            }
            const rc = W * (ring.R + f * 0.07 + s) * 0.78;
            const wd = W * (0.01 + 0.03 * (0.5 + 0.5 * Math.sin(2 * th + t * 0.5 + k * 0.7 + ring.ph))) * 0.78;
            const cs = Math.cos(th);
            const sn = Math.sin(th);
            ox.push(c + cs * (rc + wd));
            oy.push(c + sn * (rc + wd));
            ix.push(c + cs * (rc - wd));
            iy.push(c + sn * (rc - wd));
          }
          g.beginPath();
          g.moveTo(ox[0], oy[0]);
          for (let i = 1; i <= N; i++) g.lineTo(ox[i], oy[i]);
          g.closePath();
          g.moveTo(ix[0], iy[0]);
          for (let i = N - 1; i >= 0; i--) g.lineTo(ix[i], iy[i]);
          g.closePath();
          const col = dark ? ring.dark : ring.light;
          g.globalAlpha = 1;
          g.fillStyle = `rgba(${ring.fill},${dark ? 0.075 : 0.05})`;
          g.fill("evenodd");
          g.globalAlpha = (dark ? 0.22 : 0.3) + 0.2 * (1 - Math.abs(f - 0.5) * 1.6);
          g.strokeStyle = col;
          g.lineWidth = 1;
          g.stroke();
        }
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
    };

    const frame = () => {
      t += 0.012;
      render();
      if (running) raf = requestAnimationFrame(frame);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    // Redibuja al cambiar de tema (la clase "dark" va en <html>)
    const mo = new MutationObserver(render);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(frame);
        } else if (!e.isIntersecting) {
          running = false;
          cancelAnimationFrame(raf);
        }
      });
      io.observe(cv);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io?.disconnect();
    };
  }, [reduceMotion]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
}
