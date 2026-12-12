/**
 * CaseStudyHero — portada compartida de los casos de estudio.
 *
 *  - Fondo bg-page con estrellas del sistema (skyStars, decorativas y aria-hidden)
 *  - Eyebrow, h1, bajada y chips del sistema
 *  - Mockup de dispositivos a la derecha
 *
 * Variantes:
 *  "phones"        → dos teléfonos superpuestos (IUPI, Bookie, Milestone)
 *  "desktop-phone" → navegador + teléfono flotante (Mas+ Bank, Portfolio)
 *
 * Solo usa tokens del sistema. El color propio de cada caso ya no se aplica;
 * brandColor / brandColorDark se aceptan por compatibilidad y se ignoran.
 */

import { motion } from "motion/react";
import { useTheme } from "../../contexts/ThemeContext";
import { Chip } from "../ds/Chip";
import { Container } from "../ds/Container";
import { skyStars } from "../Projects";

/* ─── Types ─────────────────────────────────────────────────────────────── */
export interface CaseStudyHeroProps {
  /** Texto de la etiqueta, ej. "Caso de Estudio · IUPI" */
  badgeLabel: string;
  /** Parte simple del H1, ej. "IUPI –" */
  titlePrefix: string;
  /** Parte destacada del H1, ej. "Ahorro e Inversiones" */
  titleAccent: string;
  description: string;
  tags: string[];
  /** Imagen de respaldo para todos los marcos cuando no hay una específica */
  image: string;
  imageAlt: string;
  /** phones — pantalla del primer teléfono (adelante, rotado -6°) */
  imageMobile1?: string;
  /** phones — pantalla del segundo teléfono (atrás, rotado +6°) */
  imageMobile2?: string;
  /** desktop-phone — contenido del marco de navegador */
  imageDesktop?: string;
  /** desktop-phone — contenido del teléfono flotante */
  imageMobileSmall?: string;
  /** @deprecated El color del caso ya no se aplica; se ignora. */
  brandColor?: string;
  /** @deprecated Se ignora. */
  brandColorDark?: string;
  /** Estilo del mockup */
  variant?: "phones" | "desktop-phone";
}

/* ─── Marco de teléfono (la carcasa es un objeto físico: negro en claro y oscuro) ── */
function PhoneFrame({
  image, alt, rotation, width = 196, marginLeft = 0, marginTop = 0, zIndex = 1,
}: {
  image: string; alt: string; rotation: number; width?: number;
  marginLeft?: number; marginTop?: number; zIndex?: number;
}) {
  const border   = Math.round(width * 0.038);
  const radius   = Math.round(width * 0.158);
  const notchH   = Math.round(width * 0.082);
  const pillW    = Math.round(width * 0.30);
  const pillH    = Math.round(width * 0.038);
  const screenH  = Math.round(width * 1.72);

  return (
    <div
      className="relative shrink-0 overflow-hidden border-black bg-black shadow-(--shadow-capture)"
      style={{
        width, marginLeft, marginTop, zIndex,
        borderRadius: radius,
        borderWidth: border,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <div className="flex items-center justify-center bg-black" style={{ height: notchH }}>
        <div className="rounded-control bg-white/20" style={{ width: pillW, height: pillH }} />
      </div>
      <img src={image} alt={alt} className="block w-full object-cover" style={{ height: screenH }} />
    </div>
  );
}

/* ─── Marco de navegador ── */
function DesktopFrame({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-inner border-2 border-line-strong bg-surface shadow-(--shadow-capture)">
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-divider bg-capture pl-2.5">
        <span className="size-2 rounded-control bg-line-strong" />
        <span className="size-2 rounded-control bg-line-strong" />
        <span className="size-2 rounded-control bg-line-strong" />
      </div>
      <img src={image} alt={alt} className="block h-64 w-full object-cover" />
    </div>
  );
}

/* ─── Componente principal ── */
export function CaseStudyHero({
  badgeLabel,
  titlePrefix,
  titleAccent,
  description,
  tags,
  image,
  imageAlt,
  imageMobile1,
  imageMobile2,
  imageDesktop,
  imageMobileSmall,
  variant = "phones",
}: CaseStudyHeroProps) {
  const { isDark } = useTheme();

  return (
    <section
      aria-label="Presentación del caso de estudio"
      className="relative min-h-screen overflow-hidden bg-page pt-24 md:pt-28 pb-16 md:pb-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: skyStars(isDark, 5) }} />

      {/* ── Etiqueta (centrada) ── */}
      <Container layered className="mb-12 flex justify-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow text-accent-text"
        >
          {badgeLabel}
        </motion.p>
      </Container>

      {/* ── Dos columnas ── */}
      <Container layered className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          className="text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-stat sm:text-title lg:text-display font-extrabold leading-tight text-ink">
            {titlePrefix}{" "}
            <span className="text-link">{titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-measure mx-auto lg:mx-0 text-lead text-ink-body">
            {description}
          </p>

          <ul className="mt-8 flex flex-wrap justify-center lg:justify-start gap-2">
            {tags.map((tag) => (
              <Chip as="li" key={tag} variant="tag">{tag}</Chip>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {variant === "phones" ? (
            /* Dos teléfonos (escalados en mobile para que no se corten contra el borde) */
            <div className="flex items-center justify-center scale-[0.82] sm:scale-100 origin-center">
              <PhoneFrame image={imageMobile1 ?? image} alt={imageAlt} rotation={-6} zIndex={10} width={186} />
              <PhoneFrame image={imageMobile2 ?? imageMobile1 ?? image} alt="" rotation={6} zIndex={9} width={186} marginLeft={-32} marginTop={40} />
            </div>
          ) : (
            /* Navegador + teléfono flotante */
            <div className="relative pb-10 pr-4 sm:pr-8">
              <DesktopFrame image={imageDesktop ?? image} alt={imageAlt} />
              <div className="absolute -bottom-2 -right-2 sm:-right-6 z-(--z-content)">
                <PhoneFrame image={imageMobileSmall ?? imageMobile1 ?? image} alt="" rotation={8} width={156} />
              </div>
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
