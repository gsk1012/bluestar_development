// Is de eerste ondoorzichtige achtergrond op dit punt donker? Elementen binnen
// `skip` (een selector) tellen niet mee, zodat een zwevend element niet naar
// zichzelf kijkt. Voor teksten die op indigo wit moeten worden.
export function isDarkAt(x, y, skip) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (skip && el.closest(skip)) continue;
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!m || (m.length === 4 && +m[3] === 0)) continue;
    const [r, g, b] = m.map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140;
  }
  return false;
}
