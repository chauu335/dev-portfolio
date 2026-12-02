import { useEffect, useState } from "react";
import { isReducedMotion } from "./useReducedMotion";

const STEP = 13; // degrees between medallions on the arc
const R = 460; // arc radius, must match --R in celestial.css

/**
 * Drives everything tied to scroll position, written straight to the DOM on each animation
 * frame (no React re-render per frame):
 *  - the dial's outer / inner layers turn with scroll (opposite directions)
 *  - the arc nav turns so the current section sits at its right-most point
 *  - each medallion's --fill crossfades as you pass from one section to the next
 * Returns the current section index, which only changes when you cross into a new section.
 */
export function useScrollDriver() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main > section")];
    const outer = document.querySelector<HTMLElement>(".dial-layers .turn-outer");
    const inner = document.querySelector<HTMLElement>(".dial-layers .turn-inner");
    const medals = [...document.querySelectorAll<HTMLElement>(".arc .medal")];
    const narrow = matchMedia("(max-width: 860px)");
    let last = -1;
    let ticking = false;

    // Scroll position as a fractional section index (0 = Home … 4 = Contact).
    const progress = () => {
      const y = scrollY + 2; // a section counts as reached once its top hits the top of the screen
      for (let i = sections.length - 1; i >= 0; i--) {
        const top = sections[i].offsetTop;
        if (y >= top) {
          if (i === sections.length - 1) return i;
          return i + Math.min(1, (y - top) / (sections[i + 1].offsetTop - top));
        }
      }
      return 0;
    };

    const update = () => {
      ticking = false;
      const p = progress();
      if (!isReducedMotion() && outer && inner) {
        outer.style.transform = `rotate(${-p * 24}deg)`;
        inner.style.transform = `rotate(${p * 16}deg)`;
      }
      medals.forEach((m, k) => {
        // full until 35% of the way to a neighbour, quick crossfade, empty after 65%
        m.style.setProperty("--fill", Math.min(1, Math.max(0, (0.65 - Math.abs(k - p)) / 0.3)).toFixed(3));
        const pos = m.firstElementChild as HTMLElement;
        if (narrow.matches) {
          pos.style.transform = pos.style.opacity = "";
          return;
        }
        const a = (k - p) * STEP;
        pos.style.transform = `rotate(${a}deg) translateX(${R}px) rotate(${-a}deg)`;
        pos.style.opacity = String(Math.max(0.6, 1 - Math.abs(k - p) * 0.1));
      });
      const i = Math.round(p);
      if (i !== last) {
        last = i;
        setCurrent(i);
        history.replaceState(null, "", `#${sections[i].id}`); // refresh / sharing keeps the section
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    // The page renders after load, so the browser can't jump to a #section on its own.
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) scrollTo({ top: target.offsetTop, behavior: "instant" });

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", update);
    narrow.addEventListener("change", update);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", update);
      narrow.removeEventListener("change", update);
    };
  }, []);

  return current;
}
