import { useCallback, useState } from "react";

const KEY = "reduce-motion";

/** True when motion should be reduced (<html class="rm">). index.html sets the initial value before first paint. */
export const isReducedMotion = () => document.documentElement.classList.contains("rm");

/** Reduce-motion state plus a toggle that remembers the visitor's choice. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(isReducedMotion);
  const toggle = useCallback(() => {
    const next = !isReducedMotion();
    document.documentElement.classList.toggle("rm", next);
    localStorage.setItem(KEY, next ? "1" : "0");
    setReduced(next);
  }, []);
  return { reduced, toggle };
}
