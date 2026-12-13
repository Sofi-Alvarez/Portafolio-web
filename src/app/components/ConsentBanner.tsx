import { useEffect, useRef, useState } from "react";
import { getConsent, onConsentOpen, setConsent, type ConsentChoice } from "../../utils/analytics";
import { Button } from "./ds/Button";
import { Card } from "./ds/Card";

/**
 * Aviso de cookies de analítica (Consent Mode v2). Ver docs/analytics.md.
 *
 * - Aparece mientras la persona no eligió; "Aceptar" y "Rechazar" tienen el mismo peso.
 * - No es un diálogo modal: no roba el foco ni bloquea la página.
 * - El enlace "Preferencias de cookies" del footer lo vuelve a abrir (openConsentPreferences);
 *   en ese caso el foco entra al aviso y vuelve al enlace al elegir.
 */
export function ConsentBanner() {
  const [shown, setShown] = useState(() => getConsent() === null);
  const reopened = useRef(false);
  const returnTo = useRef<HTMLElement | null>(null);
  const firstButton = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);

  useEffect(
    () =>
      onConsentOpen(() => {
        reopened.current = true;
        returnTo.current = document.activeElement as HTMLElement | null;
        setShown(true);
      }),
    [],
  );

  useEffect(() => {
    if (shown && reopened.current) firstButton.current?.focus();
  }, [shown]);

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setShown(false);
    if (reopened.current) {
      reopened.current = false;
      returnTo.current?.focus();
    }
  };

  if (!shown) return null;

  return (
    <section
      aria-labelledby="consent-title"
      className="fixed z-(--z-nav) left-4 right-20 bottom-4 sm:right-auto sm:left-6 sm:bottom-6 sm:w-[26rem]"
    >
      <Card border="strong" className="p-5 shadow-(--shadow-float)">
        <h2 id="consent-title" className="m-0 text-body-lg font-semibold text-ink">
          Cookies de analítica
        </h2>
        <p className="mt-2 mb-4 text-body text-ink-body">
          Uso Google Analytics para entender cómo se recorre este portfolio y mejorarlo. Si aceptás, guarda cookies;
          si rechazás, no guarda nada que te identifique.
        </p>
        <div className="flex gap-3">
          <Button ref={firstButton} size="md" variant="secondary" className="flex-1" onClick={() => choose("denied")}>
            Rechazar
          </Button>
          <Button size="md" className="flex-1" onClick={() => choose("granted")}>
            Aceptar
          </Button>
        </div>
      </Card>
    </section>
  );
}
