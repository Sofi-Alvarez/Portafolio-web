import { useEffect, useRef } from "react";

/** Llama a `onChange` cada vez que `value` cambia, sin disparar en el primer render */
export function useTrackChange<T>(value: T, onChange: (value: T) => void): void {
  const first = useRef(true);
  const cb = useRef(onChange);
  cb.current = onChange;
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    cb.current(value);
  }, [value]);
}
