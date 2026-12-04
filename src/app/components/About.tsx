import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import sofiaPhoto from "../../imports/foto_sofia.webp";

const TAGS = ["Spec-driven", "Accesibilidad", "Research"];

const STATS = [
  { value: "1,5 años", label: "Trabajando con Claude" },
  { value: "2023", label: "Formación en diseño UX/UI en Educación IT" },
  { value: "UNA", label: "Profesorado en Artes Visuales; tesis de la Licenciatura en curso" },
];

export function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-[#E8EFEF] dark:bg-[#041010]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-[5fr_6fr] gap-10 md:gap-16 items-center">
          {/* Foto con halo de curvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-[380px] md:max-w-[460px] aspect-square"
          >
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
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1313] dark:text-white mb-6">
              Sobre mí
            </h2>
            <p className="text-lg text-[#364646] dark:text-[#DCE6E6] leading-relaxed mb-4">
              Soy Sofía, Product Designer & UX/UI Designer. Diseño productos digitales de punta a
              punta, con especialización en spec-driven development, accesibilidad y research.
              Mi foco está en fintech y finanzas personales.
            </p>
            <p className="text-lg text-[#364646] dark:text-[#DCE6E6] leading-relaxed mb-4">
              Mi diferencial está en cómo conecto diseño y especificación. Antes de construir,
              traduzco cada pantalla de Figma a una especificación precisa, y con eso dirijo el
              desarrollo con Claude, herramienta con la que trabajo hace año y medio. Las
              decisiones de diseño las tomo yo y las valido con research y testeo con usuarios.
            </p>
            <p className="text-lg text-[#364646] dark:text-[#DCE6E6] leading-relaxed mb-4">
              Mi diferencial también está en la accesibilidad. Trabajé como profesora con
              personas con discapacidad cognitiva, y esa experiencia de primera mano me dio una
              mirada más empática para diseñar experiencias web y digitales accesibles{" "}
              (<strong className="text-[#025959] dark:text-[#4ECFCF]">WCAG</strong>) para la mayor
              cantidad de personas posible, pensadas desde el inicio de cada proyecto.
            </p>
            <p className="text-lg text-[#364646] dark:text-[#DCE6E6] leading-relaxed mb-4">
              Me formé en diseño UX/UI en Educación IT en 2023. Vengo del mundo del arte: soy
              profesora en Artes Visuales y estoy transitando la tesis de la Licenciatura en
              Artes Visuales en la Universidad Nacional de las Artes.
            </p>
            <p className="text-lg text-[#364646] dark:text-[#DCE6E6] leading-relaxed mb-6">
              Trabajo como freelance desde Buenos Aires, Argentina, y me interesan las
              oportunidades remotas o híbridas en la zona.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Enfoques">
              {TAGS.map((tag) => (
                <li
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm font-medium text-[#0A1313] dark:text-white border border-[rgba(2,89,89,.35)] dark:border-[rgba(78,207,207,.35)] bg-white/60 dark:bg-[#101C1C]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Formación y experiencia */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 md:mt-20">
          {STATS.map((stat, i) => (
            <motion.li
              key={stat.value}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative rounded-2xl p-6 bg-white dark:bg-[#101C1C] border border-[rgba(2,89,89,.24)] dark:border-[rgba(78,207,207,.30)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-[#FF8300]"
              />
              <div className="text-4xl font-bold mb-2 text-[#025959] dark:text-[#4ECFCF]">
                {stat.value}
              </div>
              <div className="text-[#364646] dark:text-[#DCE6E6]">{stat.label}</div>
            </motion.li>
          ))}
        </ul>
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

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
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
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
}
