import { useId } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { LOGO } from "./logoGeometry";

/* Logotipo SA orbital, dibujado en código.
   · Las letras son trazos (no dependen de que cargue la fuente).
   · La separación entre órbita, letras y planeta se hace recortando con máscaras,
     así funciona sobre cualquier fondo (también transparente o con degradado). */

type Variant = "auto" | "light" | "dark" | "white";

const COLORS = {
  /* para fondos oscuros */
  dark: { letters: "#F8FEFE", g1: "#4ECFCF", g2: "#FF8300", planet: "#FF8300" },
  /* para fondos claros */
  light: { letters: "#0A1515", g1: "#025959", g2: "#FF8300", planet: "#FF8300" },
  /* monocromo blanco sobre teal (footer), con el planeta como acento */
  white: { letters: "#FFFFFF", g1: "#FFFFFF", g2: "#FFFFFF", planet: "#FF8300" },
} as const;

type Props = {
  /** Alto en px. El ancho sale de la proporción del logotipo. */
  height?: number;
  /** "auto" sigue el tema de la página. */
  variant?: Variant;
  /** Si se pasa, el logotipo se anuncia con ese nombre; si no, es decorativo. */
  title?: string;
  className?: string;
};

export function Logo({ height = 40, variant = "auto", title, className }: Props) {
  const { isDark } = useTheme();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = COLORS[variant === "auto" ? (isDark ? "dark" : "light") : variant];
  const [x, y, w, h] = LOGO.viewBox;
  const [dS, dA] = LOGO.letters;
  const { cx, cy, r, rVis } = LOGO.planet;
  const gp = LOGO.gapPx;
  const gl = LOGO.gapLocal;
  const mask = { x, y, width: w, height: h, maskUnits: "userSpaceOnUse" as const };
  const ring = (extra: object) => <path d={LOGO.ringD} fillRule="evenodd" {...extra} />;
  const planetCut = <circle cx={cx} cy={cy} r={r} fill="#000" stroke="#000" strokeWidth={2 * gl} />;

  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      height={height}
      width={(height * w) / h}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={`g${uid}`} gradientUnits="userSpaceOnUse" x1="14" y1="0" x2="286" y2="0">
          <stop offset="0" stopColor={c.g1} />
          <stop offset="1" stopColor={c.g2} />
        </linearGradient>
        <clipPath id={`t${uid}`}><rect x="0" y="0" width="300" height="150.8" /></clipPath>
        <clipPath id={`b${uid}`}><rect x="0" y="149.2" width="300" height="150.8" /></clipPath>
        {/* órbita de atrás: se recorta alrededor de las letras */}
        <mask id={`mb${uid}`} {...mask}>
          <rect x={x} y={y} width={w} height={h} fill="#fff" />
          <g fill="#000" stroke="#000" strokeWidth={2 * gp} strokeLinejoin="round"><path d={dS} /><path d={dA} /></g>
        </mask>
        {/* letras: se recortan alrededor de la órbita de adelante y del planeta */}
        <mask id={`ml${uid}`} {...mask}>
          <rect x={x} y={y} width={w} height={h} fill="#fff" />
          <g transform={LOGO.ringT}>
            <g clipPath={`url(#b${uid})`}>{ring({ fill: "#000", stroke: "#000", strokeWidth: 2 * gl, strokeLinejoin: "round" })}</g>
            {planetCut}
          </g>
        </mask>
        {/* órbita de adelante: se recorta alrededor del planeta */}
        <mask id={`mf${uid}`} {...mask}>
          <rect x={x} y={y} width={w} height={h} fill="#fff" />
          <g transform={LOGO.ringT}>{planetCut}</g>
        </mask>
      </defs>

      <g mask={`url(#mb${uid})`}>
        <g transform={LOGO.ringT}><g clipPath={`url(#t${uid})`}>{ring({ fill: `url(#g${uid})` })}</g></g>
      </g>
      <g mask={`url(#ml${uid})`} fill={c.letters}><path d={dS} /><path d={dA} /></g>
      <g mask={`url(#mf${uid})`}>
        <g transform={LOGO.ringT}><g clipPath={`url(#b${uid})`}>{ring({ fill: `url(#g${uid})` })}</g></g>
      </g>
      <g transform={LOGO.ringT}><circle cx={cx} cy={cy} r={rVis} fill={c.planet} /></g>
    </svg>
  );
}
