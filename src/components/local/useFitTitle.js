import { useLayoutEffect } from "react";

const MIN = 24;
const MAX = 52;

/*
 * Houdt een kop op precies één regel per regel-element ([data-line]): de
 * lettergrootte volgt de beschikbare breedte, tussen MIN en MAX. Zonder script
 * blijft de maat uit de CSS staan en breekt de kop gewoon af.
 */
export default function useFitTitle(ref) {
  useLayoutEffect(() => {
    const title = ref.current;
    if (!title) return;
    const lines = [...title.querySelectorAll("[data-line]")];
    let width = -1;

    const fit = () => {
      const css = getComputedStyle(title);
      const room = title.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
      if (room <= 0) return;
      title.classList.add("is-fitted");
      title.style.fontSize = `${MAX}px`;
      const widest = Math.max(...lines.map((line) => line.getBoundingClientRect().width));
      // Halve pixel marge tegen afronding.
      const size = Math.max(MIN, Math.min(MAX, (MAX * (room - 0.5)) / widest));
      title.style.fontSize = `${size}px`;
    };

    // Alleen opnieuw meten als de breedte verandert (niet door de hoogte die fit zelf geeft).
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      fit();
    });
    observer.observe(title);
    fit();
    document.fonts?.ready.then(fit);

    return () => observer.disconnect();
  });
}
