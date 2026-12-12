import { Button } from "./ds/Button";
import { Card } from "./ds/Card";
import { Chip } from "./ds/Chip";
import { TextLink } from "./ds/TextLink";
import { SectionTitle, SectionLead } from "./ds/SectionHeading";
import { Switch } from "./ds/Switch";
import { ChoiceCard } from "./ds/ChoiceCard";
import { NavItem } from "./ds/NavItem";
import { DrawerItem } from "./ds/DrawerItem";
import { PagerDot } from "./ds/PagerDot";
import { IconButton } from "./ds/IconButton";
import { CircleLink } from "./ds/CircleLink";
import { Alert } from "./ds/Alert";
import { Badge } from "./ds/Badge";
import { Avatar, AvatarGroup } from "./ds/Avatar";
import { Skeleton } from "./ds/Skeleton";
import { ProgressBar } from "./ds/ProgressBar";
import { EmptyState } from "./ds/EmptyState";
import { Breadcrumb } from "./ds/Breadcrumb";
import { Table, Th, Td, Tr } from "./ds/Table";
import { Tabs } from "./ds/Tabs";
import { Tooltip } from "./ds/Tooltip";
import { Menu } from "./ds/Menu";
import { Modal } from "./ds/Modal";
import { ToastProvider, useToast } from "./ds/Toast";
import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun, ArrowUpRight, Waves, Type, Eye, Boxes, Download } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { skyStars } from "./Projects";
import sofiaPhoto from "../../imports/foto_sofia.webp";

/* Página viva del design system. Usa los mismos tokens y clases que la landing.
   La documentación escrita está en docs/design-system/ (fuente de verdad). */

const SECTIONS = [
  ["color", "Color"],
  ["tipografia", "Tipografía"],
  ["forma", "Forma y espacio"],
  ["estructura", "Movimiento y capas"],
  ["botones", "Botones y chips"],
  ["formularios", "Campos y mensajes"],
  ["controles", "Controles"],
  ["superposiciones", "Superposiciones"],
  ["datos", "Datos y navegación"],
  ["carga", "Carga y vacío"],
  ["tarjetas", "Tarjetas"],
  ["fondos", "Fondos"],
  ["accesibilidad", "Accesibilidad"],
] as const;

/* Contraste WCAG entre dos colores "#rrggbb" o "rgb(r, g, b)" */
function rgb(c: string): [number, number, number] | null {
  const s = c.trim();
  const h = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (h) {
    const x = h[1].length === 3 ? h[1].split("").map((c) => c + c).join("") : h[1];
    return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)) as [number, number, number];
  }
  const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  return m ? [+m[1], +m[2], +m[3]] : null;
}
function lum([r, g, b]: [number, number, number]) {
  const f = (v: number) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(a: string, b: string) {
  const A = rgb(a), B = rgb(b);
  if (!A || !B) return null;
  const [hi, lo] = [lum(A), lum(B)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/* Lee el valor real de una variable CSS del tema activo */
function useVar(name: string, isDark: boolean) {
  const [v, setV] = useState("");
  useEffect(() => {
    const id = requestAnimationFrame(() => setV(getComputedStyle(document.documentElement).getPropertyValue(name).trim()));
    return () => cancelAnimationFrame(id);
  }, [name, isDark]);
  return v;
}

const EYEBROW = "eyebrow";
const FOCUS = "focus-ring";

function Block({ id, eyebrow, title, lead, children }: { id: string; eyebrow: string; title: string; lead: string; children: ReactNode }) {
  return (
    <section id={id} className="relative py-16 md:py-24 border-t border-action/20 scroll-mt-24">
      <div className="max-w-narrow mx-auto px-6 lg:px-12">
        <p className={`${EYEBROW} text-link`}>{eyebrow}</p>
        <SectionTitle className="mt-3">{title}</SectionTitle>
        <SectionLead className="mt-4 max-w-[40rem]">{lead}</SectionLead>
        <div className="mt-12 flex flex-col gap-12">{children}</div>
      </div>
    </section>
  );
}
const Sub = ({ children }: { children: ReactNode }) => <h3 className="text-title-sm font-extrabold text-ink mb-5">{children}</h3>;
const Code = ({ children }: { children: ReactNode }) => (
  <code className="font-mono text-caption text-ink-body bg-tint rounded px-1.5 py-0.5">{children}</code>
);

/* ── Color ─────────────────────────────────────────────── */
function Token({ name, util, cls, cssVar, isDark, note }: { name: string; util: string; cls: string; cssVar: string; isDark: boolean; note: string }) {
  const hex = useVar(cssVar, isDark);
  const page = useVar("--page", isDark);
  const r = hex && page ? ratio(hex, page) : null;
  return (
    <Card as="li" className="p-5 flex flex-col gap-3">
      <span className={`text-title-sm font-extrabold ${cls}`}>Aa</span>
      <div>
        <p className="text-body font-semibold text-ink">{name}</p>
        <p className="text-caption text-ink-muted"><Code>{util}</Code></p>
      </div>
      <p className="text-caption text-ink-muted">
        {hex || "…"}{r ? ` · ${r.toFixed(2)}:1 sobre el fondo` : ""}
      </p>
      <p className="text-caption text-ink-body">{note}</p>
    </Card>
  );
}

function Surface({ name, util, cssVar, cls, isDark }: { name: string; util: string; cssVar: string; cls: string; isDark: boolean }) {
  const val = useVar(cssVar, isDark);
  return (
    <li className="flex flex-col gap-3">
      <div className={`h-20 rounded-card grid place-items-center text-body font-semibold ${cls}`}>{util.startsWith("text-on-") ? "Aa" : ""}</div>
      <div>
        <p className="text-body font-semibold text-ink">{name}</p>
        <p className="text-caption text-ink-muted"><Code>{util}</Code></p>
        <p className="text-caption text-ink-muted mt-1">{val || "…"}</p>
      </div>
    </li>
  );
}

function ColorSection({ isDark }: { isDark: boolean }) {
  const tokens = [
    ["Título", "text-ink", "text-ink", "--ink", "h1–h3 y números."],
    ["Cuerpo", "text-ink-body", "text-ink-body", "--ink-body", "Párrafos."],
    ["Secundario", "text-ink-muted", "text-ink-muted", "--ink-muted", "Metadatos y pies."],
    ["Link / teal", "text-link", "text-link", "--link", "Links, etiquetas y acciones."],
    ["Naranja chico", "text-accent-text", "text-accent-text", "--accent-text", "Menos de 24 px. Hoy: etapa en Proceso."],
    ["Naranja grande", "text-accent-lg", "text-accent-lg", "--accent-text-lg", "24 px o más. Hoy: “UX/UI” del título."],
  ] as const;
  return (
    <Block id="color" eyebrow="Fundamentos" title="Color" lead="Los tokens cambian solos con el tema. Los valores y contrastes de abajo se leen en vivo del tema activo: cambiá a oscuro y se actualizan.">
      <div>
        <Sub>Texto</Sub>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tokens.map(([n, u, c, v, note]) => <Token key={u} name={n} util={u} cls={c} cssVar={v} isDark={isDark} note={note} />)}
        </ul>
      </div>
      <div>
        <Sub>Superficies, bordes y acción</Sub>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {([
            ["Fondo", "bg-page", "--page", "bg-page border border-line"],
            ["Superficie", "bg-surface", "--surface", "bg-surface border border-line"],
            ["Borde", "border-line", "--line", "bg-page border-2 border-line"],
            ["Borde fuerte", "border-line-strong", "--line-strong", "bg-page border-2 border-line-strong"],
            ["Separador", "border-divider", "--divider", "bg-surface border-2 border-divider"],
            ["Acción", "bg-action", "--action", "bg-action"],
            ["Acción (hover)", "bg-action-hover", "--action-hover", "bg-action-hover"],
            ["Texto sobre acción", "text-on-action", "--on-action", "bg-action text-on-action"],
            ["Texto sobre naranja", "text-on-orange", "--color-on-orange", "bg-brand-orange text-on-orange"],
            ["Interruptor apagado", "bg-switch-off", "--switch-off", "bg-switch-off"],
            ["Tinte de hover", "bg-tint", "--tint", "bg-tint border border-line"],
          ] as const).map(([n, u, v, cls]) => <Surface key={u} name={n} util={u} cssVar={v} cls={cls} isDark={isDark} />)}
        </ul>
      </div>
      <div>
        <Sub>Marca (no cambia con el tema)</Sub>
        <ul className="grid gap-4 sm:grid-cols-3">
          {[
            ["brand-teal", "#025959", "bg-brand-teal", "text-white"],
            ["brand-teal-light", "#4ECFCF", "bg-brand-teal-light", "text-[#0A1313]"],
            ["brand-orange", "#FF8300", "bg-brand-orange", "text-[#0A1313]"],
          ].map(([n, hex, bg, fg]) => (
            <li key={n} className={`rounded-card p-5 h-28 flex flex-col justify-end ${bg} ${fg}`}>
              <p className="text-body font-semibold">{n}</p>
              <p className="text-caption">{hex}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Sub>Estados</Sub>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {([
            ["Éxito", "text-success", "--success", "bg-success"],
            ["Error", "text-error", "--error", "bg-error"],
            ["Advertencia", "text-warning", "--warning", "bg-warning"],
            ["Información", "text-info", "--info", "bg-info"],
          ] as const).map(([n, u, v, cls]) => <Surface key={u} name={n} util={u} cssVar={v} cls={cls} isDark={isDark} />)}
        </ul>
        <p className="text-body text-ink-body mt-4 max-w-[40rem]">Advertencia e información reutilizan el naranja de texto y el teal de marca. Nunca se comunica un estado solo con color: va con ícono y texto.</p>
      </div>
    </Block>
  );
}

/* ── Tipografía ────────────────────────────────────────── */
function TypeSection() {
  const scale = [
    ["text-caption", "14", "Etiquetas, chips, secundario"],
    ["text-body", "16", "Cuerpo"],
    ["text-body-lg", "18", "Cuerpo destacado, botones grandes"],
    ["text-lead", "20", "Bajadas y citas"],
    ["text-title-sm", "24", "Título de tarjeta (h3)"],
    ["text-stat", "36", "Números y h2 en mobile"],
    ["text-title", "48", "h2 en desktop"],
    ["text-display", "72", "h1 en desktop"],
  ] as const;
  return (
    <Block id="tipografia" eyebrow="Fundamentos" title="Tipografía" lead="Ocho tamaños con piso de 14 px y tres pesos: 400, 600 y 800. No hay valores intermedios.">
      <div>
        <Sub>Escala</Sub>
        <ul className="divide-y divide-action/20 border-y border-action/20">
          {scale.map(([cls, px, use]) => (
            <li key={cls} className="py-4 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
              <div className="md:w-56 shrink-0"><Code>{cls}</Code> <span className="text-caption text-ink-muted">· {px} px</span></div>
              <p className={`${cls} font-extrabold text-ink leading-tight min-w-0 break-words`}>Product Designer</p>
              <p className="text-caption text-ink-muted md:ml-auto md:text-right">{use}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Sub>Pesos</Sub>
        <div className="grid gap-4 sm:grid-cols-3">
          {[["font-normal", "400", "Cuerpo"], ["font-semibold", "600", "Etiquetas, botones, énfasis"], ["font-extrabold", "800", "Títulos y números"]].map(([c, w, u]) => (
            <Card key={c} className="p-5">
              <p className={`text-title-sm ${c} text-ink`}>Diseño con criterio</p>
              <p className="text-caption text-ink-muted mt-2"><Code>{c}</Code> · {w} · {u}</p>
            </Card>
          ))}
        </div>
      </div>
      <div>
        <Sub>Roles</Sub>
        <Card className="p-6 md:p-10 flex flex-col gap-5">
          <p className={`${EYEBROW} text-link`}>Eyebrow · text-caption semibold, 0,1em</p>
          <SectionTitle>Título de sección (h2)</SectionTitle>
          <SectionLead className="max-w-[40rem]">Bajada: text-body-lg en tinta de cuerpo, con ancho máximo de 40 rem para que se lea cómodo.</SectionLead>
          <p className="text-body text-ink-body max-w-[40rem]">Cuerpo: text-body. Un párrafo común, con <b className="font-semibold">énfasis en semibold</b> cuando haga falta.</p>
          <p className="text-caption text-ink-muted">Secundario: text-caption en tinta apagada.</p>
          <p className={`${EYEBROW} text-accent-text`}>Eyebrow naranja · text-accent-text</p>
          <p className="text-title-sm font-extrabold text-accent-lg">Naranja grande: solo desde 24 px</p>
        </Card>
      </div>
    </Block>
  );
}

/* ── Forma y espacio ───────────────────────────────────── */
function ShapeSection() {
  return (
    <Block id="forma" eyebrow="Fundamentos" title="Forma y espacio" lead="Un botón es siempre pill. Las tarjetas tienen dos niveles según su rol: estándar si se repite, protagonista si es una pieza única.">
      <div>
        <Sub>Radios</Sub>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["rounded-control", "Botón y chip", "rounded-control"],
            ["rounded-card · 16 px", "Tarjeta estándar", "rounded-card"],
            ["rounded-card-featured · 24 px", "Tarjeta protagonista", "rounded-card-featured"],
            ["rounded-inner · 12 px", "Contenido interno", "rounded-inner"],
          ].map(([label, role, cls]) => (
            <li key={label} className="flex flex-col gap-3">
              <div className={`h-24 border-2 border-action bg-action/10 ${cls}`} />
              <div><p className="text-body font-semibold text-ink">{role}</p><p className="text-caption text-ink-muted"><Code>{label}</Code></p></div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Sub>Sombras</Sub>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {([
            ["shadow-md", "Navbar con scroll, etiquetas de órbita", "shadow-md"],
            ["shadow-lg", "Foto de perfil", "shadow-lg"],
            ["shadow-xl", "Menú móvil, botón de accesibilidad", "shadow-xl"],
            ["shadow-2xl", "Panel de accesibilidad", "shadow-2xl"],
            ["shadow-raise", "Pestañas del diagrama de Proceso", "shadow-raise"],
            ["shadow-lift", "Botón circular de “Ver caso” (hover)", "shadow-lift"],
            ["shadow-float", "Tarjeta de recomendación", "shadow-float"],
            ["shadow-capture", "Capturas de proyecto", "shadow-capture"],
            ["shadow-glow", "Botones del hero", "shadow-glow"],
            ["shadow-glow-hover", "Botones del hero (hover)", "shadow-glow-hover"],
          ] as const).map(([name, use, cls]) => (
            <li key={name} className="flex flex-col gap-3">
              <div className={`h-20 rounded-card bg-surface border border-line ${cls}`} />
              <div><p className="text-body font-semibold text-ink"><Code>{name}</Code></p><p className="text-caption text-ink-muted">{use}</p></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <Sub>Contenedores</Sub>
          <ul className="text-body text-ink-body flex flex-col gap-2">
            <li><Code>max-w-narrow</Code> Proyectos, Proceso, Recomendaciones</li>
            <li><Code>max-w-content</Code> Navbar, Sobre mí, Contacto, Footer</li>
            <li><Code>mx-auto px-6 lg:px-12</Code> gutter de 24 / 48 px</li>
          </ul>
        </div>
        <div>
          <Sub>Ritmo vertical</Sub>
          <ul className="text-body text-ink-body flex flex-col gap-2">
            <li><Code>py-16 md:py-24</Code> sección estándar</li>
            <li><Code>py-24 md:py-40</Code> Contacto (cierre)</li>
            <li><Code>pt-14 pb-8</Code> Footer</li>
            <li><Code>min-h-11</Code> todo target táctil (44 px)</li>
          </ul>
        </div>
      </div>
    </Block>
  );
}

/* ── Botones y chips ───────────────────────────────────── */

function ButtonsSection() {
  return (
    <Block id="botones" eyebrow="Componentes" title="Botones y chips" lead="Todos son pill, de 44 px de alto como mínimo. Pasá el mouse o usá el teclado para ver hover y foco reales.">
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="p-6 flex flex-col gap-5">
          <p className="text-body font-semibold text-ink">Primario y secundario</p>
          <div className="flex flex-wrap gap-3">
            <Button>Ver proyectos</Button>
            <Button variant="secondary">Contacto</Button>
            <Button variant="neutral">Restablecer</Button>
            <Button variant="secondary" aria-pressed="true">Detener lectura</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xl">Tamaño xl</Button>
            <Button size="md">Tamaño md</Button>
            <Button size="md" variant="secondary">Tamaño md</Button>
            <Button size="md" disabled>Deshabilitado</Button>
          </div>
          <p className="text-caption text-ink-muted">Componente real: <code>ds/Button</code>. lg para CTA de sección, xl para botón grande, md para barra y banners. Foco: contorno naranja de 2 px.</p>
        </Card>
        <div className="rounded-card p-6 flex flex-col gap-5 text-white border border-white/20 bg-[radial-gradient(75%_200%_at_20%_0%,#0E8484,#0A7A7A_45%,#025959)] dark:bg-[radial-gradient(75%_200%_at_20%_0%,#B05400,#A34900_45%,#7A3500)]">
          <p className="text-body font-semibold">Sobre fondo de marca</p>
          <Button variant="on-brand" size="md" className="self-start py-3">
            Leer el artículo <ArrowUpRight className="size-(--size-icon-sm)" aria-hidden="true" />
          </Button>
        </div>
        <Card className="p-6 flex flex-col gap-5">
          <p className="text-body font-semibold text-ink">Botón de ícono</p>
          <div className="flex flex-wrap items-center gap-3">
            <IconButton variant="tint" label="Ejemplo tint"><ArrowUpRight className="size-(--size-icon)" aria-hidden="true" /></IconButton>
            <IconButton variant="outline" label="Ejemplo outline"><ArrowUpRight className="size-(--size-icon)" aria-hidden="true" /></IconButton>
            <IconButton variant="outline" size="sm" label="Ejemplo outline chico"><ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" /></IconButton>
            <IconButton variant="ghost" label="Ejemplo ghost"><ArrowUpRight className="size-(--size-icon)" aria-hidden="true" /></IconButton>
            <IconButton variant="solid" size="lg" label="Ejemplo sólido"><ArrowUpRight className="w-8 h-8" aria-hidden="true" /></IconButton>
            <IconButton variant="outline" disabled label="Ejemplo deshabilitado"><ArrowUpRight className="size-(--size-icon)" aria-hidden="true" /></IconButton>
          </div>
          <p className="text-caption text-ink-muted">Componente real: <code>ds/IconButton</code>. Siempre con <code>label</code> (aria-label). tint, outline, ghost y solid; md 44 px, sm 40 px con área de 44 y lg 56 px.</p>
        </Card>
        <Card className="p-6 flex flex-col gap-5">
          <p className="text-body font-semibold text-ink">Chips y link de texto</p>
          <div className="flex flex-wrap gap-2">
            {["Research", "Testing", "Spec-driven"].map((t) => (
              <Chip key={t} variant="tool">{t}</Chip>
            ))}
            <Chip variant="tag">Etiqueta de método</Chip>
            <Chip variant="float">Rótulo flotante</Chip>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <TextLink href="#botones">Enlace en una frase</TextLink>
            <TextLink href="#botones" className="inline-flex items-center gap-1.5 min-h-11">Acción con ícono <ArrowUpRight className="size-(--size-icon-sm)" aria-hidden="true" /></TextLink>
            <TextLink variant="neutral" href="#botones" className="inline-flex items-center gap-2.5 min-h-11 font-normal">Ítem de lista</TextLink>
            <TextLink variant="neutral" href="#botones" className="relative hit-44 text-body-lg font-semibold">Nombre</TextLink>
          </div>
          <CircleLink to="/design-system">Ver caso</CircleLink>
          <p className="text-caption text-ink-muted">Los chips no son interactivos (<code>ds/Chip</code>: tag, tool y float). <code>ds/TextLink</code> tiene 2 variantes: link y neutral. <code>ds/CircleLink</code> es el enlace de acción de las tarjetas de proyecto.</p>
        </Card>
      </div>
    </Block>
  );
}

/* ── Campos y mensajes ─────────────────────────────────── */
const FIELD_LABEL = "text-caption font-semibold text-ink";
const FIELD_INPUT = "min-h-11 w-full rounded-inner border border-field-border bg-surface px-3.5 text-body text-ink placeholder:text-ink-muted aria-invalid:border-2 aria-invalid:border-error focus-visible:border-action disabled:opacity-(--opacity-disabled) disabled:pointer-events-none";
function FormsSection() {
  return (
    <Block id="formularios" eyebrow="Componentes" title="Campos y mensajes" lead="Campos de 44 px de alto con esquinas de 12 px (rounded-inner). El contorno cumple 3:1 contra el fondo. Los estados se comunican con ícono y texto, no solo con color.">
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ds-f1" className={FIELD_LABEL}>Correo</label>
            <input id="ds-f1" type="email" placeholder="nombre@correo.com" className={FIELD_INPUT} />
            <span className="text-caption text-ink-muted">Solo para responderte.</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ds-f2" className={FIELD_LABEL}>Correo con error</label>
            <input id="ds-f2" type="email" defaultValue="nombre@correo" aria-invalid="true" aria-describedby="ds-f2-e" className={FIELD_INPUT} />
            <span id="ds-f2-e" className="text-caption font-semibold text-error">Falta el dominio, por ejemplo .com</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ds-f3" className={FIELD_LABEL}>Deshabilitado</label>
            <input id="ds-f3" type="text" placeholder="No disponible" disabled className={FIELD_INPUT} />
          </div>
        </Card>
        <div className="flex flex-col gap-3">
          <Alert tone="success"><b className="font-extrabold text-success">Enviado.</b> Te respondo en un par de días.</Alert>
          <Alert tone="error"><b className="font-extrabold text-error">No se pudo enviar.</b> Revisá el correo e intentá de nuevo.</Alert>
          <Alert tone="warning"><b className="font-extrabold text-warning">Atención.</b> El PDF pesa más de 5 MB.</Alert>
          <Alert tone="info"><b className="font-extrabold text-info">Dato.</b> Respondo de lunes a viernes.</Alert>
        </div>
      </div>
    </Block>
  );
}

/* ── Controles ───────────────────────────────────────────── */
function ControlsSection() {
  const [sw, setSw] = useState([true, false]);
  const [pick, setPick] = useState([true, false]);
  const [dot, setDot] = useState(1);
  return (
    <Block id="controles" eyebrow="Componentes" title="Controles" lead="Interruptor, tarjeta de elección, ítems de navegación y puntos de paginación. Todos miden 44 px como mínimo y llevan el foco naranja de 2 px con offset 2.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Switch · role="switch"</p>
          <Switch label="Pausar animaciones" hint="Fondos y recorridos" Icon={Waves} checked={sw[0]} onChange={(v) => setSw([v, sw[1]])} />
          <Switch label="Apagado" hint="Pista con borde switch-off" Icon={Waves} checked={sw[1]} onChange={(v) => setSw([sw[0], v])} />
        </Card>
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>ChoiceCard · aria-pressed</p>
          <div className="grid grid-cols-2 gap-2.5">
            <ChoiceCard label="Dislexia" desc="Fuente legible y más espacio." Icon={Type} selected={pick[0]} onClick={() => setPick([!pick[0], pick[1]])} />
            <ChoiceCard label="Baja visión" desc="Texto más grande y contraste." Icon={Eye} selected={pick[1]} onClick={() => setPick([pick[0], !pick[1]])} />
          </div>
        </Card>
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>NavItem · barra en desktop</p>
          <div className="flex flex-wrap gap-2">
            <NavItem active>Proyectos</NavItem>
            <NavItem>Sobre mí</NavItem>
          </div>
        </Card>
        <Card className="p-6 flex flex-col gap-2">
          <p className={`${EYEBROW} text-link`}>DrawerItem · menú mobile</p>
          <DrawerItem active>Proyectos</DrawerItem>
          <DrawerItem>Sobre mí</DrawerItem>
        </Card>
        <Card className="p-6 flex flex-col gap-4 md:col-span-2">
          <p className={`${EYEBROW} text-link`}>PagerDot · carrusel</p>
          <div className="flex gap-1">
            {["Primera", "Segunda", "Tercera"].map((n, i) => (
              <PagerDot key={n} label={n} active={dot === i} onClick={() => setDot(i)} />
            ))}
          </div>
        </Card>
      </div>
    </Block>
  );
}

/* ── Superposiciones ─────────────────────────────────────── */
function OverlaysSection() {
  const [modal, setModal] = useState(false);
  const toast = useToast();
  return (
    <Block id="superposiciones" eyebrow="Componentes" title="Superposiciones" lead="Tooltip, menú, diálogo y aviso temporal. Todos se cierran con Esc, devuelven el foco a quien los abrió y respetan el movimiento reducido. Capas: modal 60, popover 65, toast 70.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Tooltip</p>
          <div className="pt-8">
            <Tooltip label="Descargar el PDF">
              <IconButton label="Descargar" variant="outline"><Download className="size-(--size-icon)" aria-hidden="true" /></IconButton>
            </Tooltip>
          </div>
        </Card>
        <Card className="p-6 flex flex-col gap-4 min-h-56">
          <p className={`${EYEBROW} text-link`}>Menú desplegable</p>
          <Menu label="Acciones" items={[
            { label: "Duplicar", onSelect: () => toast("Duplicado") },
            { label: "Mover", onSelect: () => toast("Movido") },
            { separator: true },
            { label: "Eliminar", danger: true, onSelect: () => toast("No se pudo eliminar", "error") },
          ]} />
        </Card>
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Modal</p>
          <div><Button size="md" onClick={() => setModal(true)}>Abrir modal</Button></div>
          <Modal
            open={modal}
            onClose={() => setModal(false)}
            title="¿Salir sin guardar?"
            footer={<><Button size="md" variant="secondary" onClick={() => setModal(false)}>Seguir editando</Button><Button size="md" onClick={() => setModal(false)}>Salir</Button></>}
          >
            Los cambios de esta etapa se pierden si salís ahora.
          </Modal>
        </Card>
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Toast</p>
          <div className="flex flex-wrap gap-3">
            <Button size="md" variant="secondary" onClick={() => toast("Cambios guardados")}>Éxito</Button>
            <Button size="md" variant="secondary" onClick={() => toast("No se pudo guardar. Probá de nuevo.", "error")}>Error</Button>
          </div>
        </Card>
      </div>
    </Block>
  );
}

/* ── Datos y navegación ──────────────────────────────────── */
function DataSection() {
  return (
    <Block id="datos" eyebrow="Componentes" title="Datos y navegación" lead="Tabs y breadcrumb para moverse; tabla, badge y avatar para mostrar datos. La tabla se desplaza dentro de su propio contenedor en pantallas angostas.">
      <div className="flex flex-col gap-8">
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Tabs</p>
          <Tabs label="Vistas del caso" items={[
            { id: "r", label: "Resumen", content: "Contexto, problema y alcance del proyecto." },
            { id: "p", label: "Proceso", content: "Investigación, decisiones y validaciones." },
            { id: "x", label: "Resultados", content: "Métricas antes y después, con su fuente." },
          ]} />
        </Card>
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Breadcrumb</p>
          <Breadcrumb items={[{ label: "Inicio", to: "/" }, { label: "Design system", to: "/design-system" }, { label: "Datos y navegación" }]} />
        </Card>
        <Table caption="Resultados por versión">
          <thead><Tr><Th>Versión</Th><Th>Estado</Th><Th numeric>Tareas resueltas</Th><Th numeric>Tiempo</Th></Tr></thead>
          <tbody>
            <Tr><Td first>Prototipo A</Td><Td><Badge tone="success">Validado</Badge></Td><Td numeric>92 %</Td><Td numeric>1 min 40 s</Td></Tr>
            <Tr><Td first>Prototipo B</Td><Td><Badge tone="warning">En revisión</Badge></Td><Td numeric>78 %</Td><Td numeric>2 min 15 s</Td></Tr>
            <Tr><Td first>Prototipo C</Td><Td><Badge tone="error">Descartado</Badge></Td><Td numeric>51 %</Td><Td numeric>3 min 05 s</Td></Tr>
          </tbody>
        </Table>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 flex flex-col gap-4">
            <p className={`${EYEBROW} text-link`}>Badge</p>
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="success">Éxito</Badge><Badge tone="error">Error</Badge><Badge tone="warning">Advertencia</Badge><Badge tone="info">Info</Badge><Badge count>3</Badge>
            </div>
          </Card>
          <Card className="p-6 flex flex-col gap-4">
            <p className={`${EYEBROW} text-link`}>Avatar</p>
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name="Ana Beltrán" size="sm" /><Avatar name="Carlos Díaz" /><Avatar name="Elena Fuentes" size="lg" /><Avatar name="Sofía Álvarez" src={sofiaPhoto} size="lg" />
              <AvatarGroup people={[{ name: "Ana Beltrán" }, { name: "Carlos Díaz" }, { name: "Elena Fuentes" }, { name: "Gabriel Haro" }, { name: "Inés Juárez" }]} />
            </div>
          </Card>
        </div>
      </div>
    </Block>
  );
}

/* ── Carga y vacío ───────────────────────────────────────── */
function LoadingSection() {
  const [v, setV] = useState(60);
  return (
    <Block id="carga" eyebrow="Componentes" title="Carga y vacío" lead="Skeleton para reservar el lugar, barra de progreso con su número y estado vacío con una sola acción.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Skeleton</p>
          <Skeleton className="h-5 w-3/5" /><Skeleton className="h-3.5" /><Skeleton className="h-3.5 w-4/5" /><Skeleton className="h-28 rounded-inner" />
        </Card>
        <Card className="p-6 flex flex-col gap-4">
          <p className={`${EYEBROW} text-link`}>Barra de progreso</p>
          <div className="flex items-baseline justify-between"><span className="font-semibold text-ink">Etapa {Math.round(v / 20)} de 5</span><span className="text-caption text-ink-muted tabular-nums">{v} %</span></div>
          <ProgressBar value={v} label="Avance del proceso" />
          <div className="flex gap-3">
            <IconButton label="Menos" variant="outline" onClick={() => setV(Math.max(0, v - 20))}>−</IconButton>
            <IconButton label="Más" variant="outline" onClick={() => setV(Math.min(100, v + 20))}>+</IconButton>
          </div>
        </Card>
        <Card className="p-6 md:col-span-2">
          <p className={`${EYEBROW} text-link mb-2`}>Estado vacío</p>
          <EmptyState icon={<Boxes aria-hidden="true" />} title="Todavía no hay proyectos" description="Cuando agregues el primero, va a aparecer acá.">
            <Button size="md">Agregar proyecto</Button>
          </EmptyState>
        </Card>
      </div>
    </Block>
  );
}

/* ── Tarjetas ──────────────────────────────────────────── */
function CardsSection() {
  return (
    <Block id="tarjetas" eyebrow="Componentes" title="Tarjetas" lead="Estándar de 16 px para lo que se repite en una lista. Protagonista de 24 px para una pieza única que se destaca. Lo de adentro baja a 12 px.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card as="article" className="p-5 sm:px-6 flex flex-col gap-3.5">
          <p className={`${EYEBROW} text-link`}>Estándar · 16 px</p>
          <h3 className="text-title-sm font-extrabold text-ink">Etapa de Proceso</h3>
          <p className="text-body text-ink-body">Tarjeta de contenido que se repite. Fondo blanco en claro y <Code>#101C1C</Code> en oscuro, borde teal translúcido.</p>
          <div className="rounded-inner border border-line px-3 py-2.5 text-body text-ink-body">Caja interna · 12 px</div>
        </Card>
        <Card as="article" variant="featured" className="p-5 md:px-7 md:py-6 text-white border border-white/20 flex flex-col gap-3 bg-[radial-gradient(75%_200%_at_20%_0%,#0E8484,#0A7A7A_45%,#025959)] dark:bg-[radial-gradient(75%_200%_at_20%_0%,#B05400,#A34900_45%,#7A3500)]">
          <p className={`${EYEBROW} text-white`}>Protagonista · 24 px</p>
          <h3 className="text-lead md:text-title-sm font-extrabold">Tarjeta Useberry</h3>
          <p className="text-body">Pieza única con degradé de marca. El degradé se oscurece lo justo para sostener texto blanco.</p>
        </Card>
      </div>
      <p className="text-body text-ink-body max-w-[40rem]">Las tarjetas de proyecto (acordeón con barra de degradé de 12 px) y la de recomendación están documentadas en <Code>docs/design-system/componentes/tarjetas.md</Code>; se ven en la landing.</p>
    </Block>
  );
}

/* ── Fondos ────────────────────────────────────────────── */
function BackgroundsSection({ isDark }: { isDark: boolean }) {
  return (
    <Block id="fondos" eyebrow="Patrones" title="Fondos" lead="Estrellas determinísticas por sección, halos y nebulosas. Son decoración: nunca reciben foco y nunca bajan el contraste del texto.">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative overflow-hidden rounded-card h-56 bg-page border border-line">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: skyStars(isDark, 3) }} />
          <p className="relative p-5 text-body font-semibold text-ink">Estrellas · skyStars(isDark, seed)</p>
        </div>
        <div className="relative overflow-hidden rounded-card h-56 bg-page border border-line">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: skyStars(isDark, 3) }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(75% 60% at 50% 100%, rgba(255,131,0,${isDark ? 0.24 : 0.32}), transparent 72%)` }} />
          <p className="relative p-5 text-body font-semibold text-ink">Halo naranja · Contacto</p>
        </div>
      </div>
      <div>
        <Sub>Separador del footer</Sub>
        <div aria-hidden="true" className="h-0.5 w-full bg-brand-line" style={{ clipPath: "polygon(0 50%, 4% 0, 96% 0, 100% 50%, 96% 100%, 4% 100%)" }} />
      </div>
    </Block>
  );
}

/* ── Movimiento, capas y tamaños ───────────────────────── */
function StructureSection() {
  const durations = [["--duration-fast", "200 ms", "Color, borde y foco"], ["--duration-base", "300 ms", "Hover de botones y tarjetas"], ["--duration-slow", "400 ms", "Desplazamientos y capturas"], ["--duration-slower", "600 ms", "Entradas de sección"]] as const;
  const layers = [["--z-content", "10", "Contenido sobre los fondos decorativos"], ["--z-raised", "20", "Zonas clicables y piezas sobre el contenido"], ["--z-guide", "30", "Regla de lectura"], ["--z-overlay", "40", "Velo del menú y panel de accesibilidad"], ["--z-nav", "50", "Barra de navegación y menú desplegable"]] as const;
  const sizes = [["--size-target", "44 px", "Área táctil mínima"], ["--size-target-lg", "48 px", "Acciones principales en mobile"], ["--size-icon-sm", "16 px", "Ícono chico"], ["--size-icon", "20 px", "Ícono estándar de botón"], ["--size-icon-lg", "24 px", "Ícono grande"]] as const;
  const Table = ({ rows }: { rows: ReadonlyArray<readonly [string, string, string]> }) => (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map(([t, v, u]) => (
        <li key={t} className="py-3 grid gap-1 sm:grid-cols-[14rem_6rem_1fr] sm:gap-4 items-baseline">
          <Code>{t}</Code><span className="text-body font-semibold text-ink">{v}</span><span className="text-body text-ink-body">{u}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <Block id="estructura" eyebrow="Fundamentos" title="Movimiento, capas y tamaños" lead="Valores que se repiten en todo el sitio. En una clase se escriben con su token: duration-(--duration-base), z-(--z-nav).">
      <div><Sub>Duraciones</Sub><Table rows={durations} /><p className="text-body text-ink-body mt-4">Curva única: <Code>ease-standard</Code> = cubic-bezier(0.22, 1, 0.36, 1).</p></div>
      <div><Sub>Capas (z-index)</Sub><Table rows={layers} /></div>
      <div><Sub>Tamaños</Sub><Table rows={sizes} /></div>
      <div>
        <Sub>Otros</Sub>
        <ul className="divide-y divide-line border-y border-line">
          {([["tracking-eyebrow", "0,1 em", "Etiquetas en mayúsculas"], ["--opacity-disabled", "0,4", "Elemento deshabilitado"], ["bg-scrim", "negro 50 %", "Velo detrás del menú móvil"], ["max-w-content / narrow / measure", "80 rem / 72 rem / 62 ch", "Contenedores y ancho de lectura"], ["--focus-width / --focus-offset", "2 px / 2 px", "Contorno de foco global"]] as const).map(([t, v, u]) => (
            <li key={t} className="py-3 grid gap-1 sm:grid-cols-[14rem_10rem_1fr] sm:gap-4 items-baseline"><Code>{t}</Code><span className="text-body font-semibold text-ink">{v}</span><span className="text-body text-ink-body">{u}</span></li>
          ))}
        </ul>
      </div>
    </Block>
  );
}

/* ── Accesibilidad ─────────────────────────────────────── */
function A11ySection() {
  const items = [
    ["Contraste", "Texto 4,5:1; texto grande y componentes 3:1. Se mide con el color efectivo, degradés incluidos."],
    ["Foco", "Outline global de 2 px (teal / cian); naranja sobre fondos propios. Nunca se quita sin reemplazo."],
    ["Teclado", "Orden de tab igual al visual. Acordeón con aria-expanded; interruptores con role=switch."],
    ["Movimiento", "Curva estándar ease-standard (cubic-bezier .22, 1, .36, 1) en las transiciones. Un solo control, “Pausar animaciones”, en Ajustes del panel de accesibilidad; respeta prefers-reduced-motion."],
    ["Targets", "Área clickeable de 44 × 44 px como mínimo (48 recomendado en mobile). Se logra con min-h-11 o con la clase hit-44, sin cambiar cómo se ve."],
    ["Semántica", "Un h1 por página, h2 por sección, h3 por tarjeta. La decoración va con aria-hidden."],
  ];
  return (
    <Block id="accesibilidad" eyebrow="Fundamentos" title="Accesibilidad" lead="Objetivo WCAG 2.2 AA. Es requisito para los casos de estudio. El detalle y la lista de migración están en docs/design-system.">
      <dl className="grid gap-4 md:grid-cols-2">
        {items.map(([t, d]) => (
          <Card key={t} className="p-5">
            <dt className="text-body font-semibold text-ink">{t}</dt>
            <dd className="text-body text-ink-body mt-1">{d}</dd>
          </Card>
        ))}
      </dl>
    </Block>
  );
}

export function DesignSystemPage() {
  const { isDark, toggleTheme } = useTheme();

  /* Página interna: no se indexa. Se restaura al salir */
  useEffect(() => {
    const prev = document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "index, follow";
    const meta = document.querySelector('meta[name="robots"]');
    meta?.setAttribute("content", "noindex, nofollow");
    return () => { meta?.setAttribute("content", prev); };
  }, []);

  return (
    <ToastProvider>
    <main id="main" tabIndex={-1} className="min-h-screen bg-page text-ink-body outline-none">
      <header className="sticky top-0 z-(--z-overlay) bg-page/95 backdrop-blur border-b border-action/20">
        <div className="max-w-content mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
          <a href="/" className={`text-body font-semibold text-ink min-h-11 inline-flex items-center rounded ${FOCUS}`}>Sofía Álvarez</a>
          <nav aria-label="Secciones del design system" className="hidden lg:flex items-center gap-1">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={`min-h-11 px-3 inline-flex items-center rounded-control text-body font-semibold text-ink-body hover:text-link ${FOCUS}`}>{label}</a>
            ))}
          </nav>
          <button type="button" onClick={toggleTheme} aria-label={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"} className={`min-w-11 h-11 grid place-items-center rounded-control text-ink-body hover:bg-brand-teal/10 dark:hover:bg-white/10 ${FOCUS}`}>
            {isDark ? <Sun className="size-(--size-icon)" aria-hidden="true" /> : <Moon className="size-(--size-icon)" aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div className="max-w-narrow mx-auto px-6 lg:px-12 pt-16 md:pt-24 pb-4">
        <p className={`${EYEBROW} text-link`}>Design system</p>
        <h1 className="text-stat sm:text-title lg:text-display font-extrabold leading-[1.08] text-ink mt-3">Interfaz del <span className="text-accent-lg">portfolio</span></h1>
        <p className="text-body-lg text-ink-body mt-5 max-w-[40rem]">Los tokens, componentes y patrones de la landing, renderizados con el mismo código. La referencia escrita vive en <Code>docs/design-system/</Code>.</p>
      </div>

      <ColorSection isDark={isDark} />
      <TypeSection />
      <ShapeSection />
      <StructureSection />
      <ButtonsSection />
      <FormsSection />
      <ControlsSection />
      <OverlaysSection />
      <DataSection />
      <LoadingSection />
      <CardsSection />
      <BackgroundsSection isDark={isDark} />
      <A11ySection />
    </main>
    </ToastProvider>
  );
}
