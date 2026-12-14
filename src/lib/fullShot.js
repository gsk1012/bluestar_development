// Volledige paginafoto's (hover-scroll) bestaan in 720 en 1440 px breed;
// mobiel haalt zo de lichte versie op.
export const FULL_SHOT_SIZES = "(max-width: 1024px) 92vw, 42rem";

export function fullShotSrcSet(src) {
  if (!src || !src.endsWith("-full.webp")) return undefined;
  return `${src.replace(/\.webp$/, "-720.webp")} 720w, ${src} 1440w`;
}
