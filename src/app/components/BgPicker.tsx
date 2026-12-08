import { BG_LABELS, setSectionBg, useSectionBg, type BgVariant, type SectionKey } from "./ui/SectionBg";

/* Selector temporal para probar fondos en el preview. Solo aparece con ?fondos en la URL
   (y se recuerda en la pestaña); en producción nadie lo ve. Se borra al elegir el fondo definitivo. */
const enabled = () => {
  if (typeof window === "undefined") return false;
  try {
    if (new URLSearchParams(window.location.search).has("fondos")) sessionStorage.setItem("fondos-picker", "1");
    return sessionStorage.getItem("fondos-picker") === "1";
  } catch { return false; }
};

function Row({ k, label }: { k: SectionKey; label: string }) {
  const { bg, sep } = useSectionBg(k);
  return (
    <fieldset className="border-0 p-0 m-0">
      <legend className="text-xs font-bold uppercase tracking-wide opacity-70 mb-1">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(BG_LABELS) as BgVariant[]).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={bg === v}
            onClick={() => setSectionBg(k, { bg: v })}
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${bg === v ? "bg-[#025959] text-white border-[#025959] dark:bg-[#4ECFCF] dark:text-[#0A1313] dark:border-[#4ECFCF]" : "border-[#025959]/40 dark:border-[#4ECFCF]/40"}`}
          >
            {BG_LABELS[v]}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={sep}
          onClick={() => setSectionBg(k, { sep: !sep })}
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${sep ? "bg-[#FF8300] text-[#111827] border-[#FF8300]" : "border-[#FF8300]/60"}`}
        >
          Separador
        </button>
      </div>
    </fieldset>
  );
}

export function BgPicker() {
  if (!enabled()) return null;
  return (
    <div
      role="group"
      aria-label="Probar fondos (temporal)"
      className="fixed z-40 left-4 bottom-4 max-w-[min(92vw,420px)] rounded-2xl border border-[#025959]/30 dark:border-[#4ECFCF]/30 bg-white/95 dark:bg-[#101C1C]/95 text-[#0A1313] dark:text-white shadow-xl backdrop-blur p-3 space-y-3"
    >
      <p className="text-sm font-bold">Probar fondos</p>
      <Row k="recs" label="Recomendaciones" />
      <Row k="contact" label="Contacto" />
    </div>
  );
}
