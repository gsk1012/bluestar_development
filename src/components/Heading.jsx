/**
 * Een lichte kop met precies één nadrukzinsnede. `parts` komt uit i18n: elk
 * oneven deel wordt vet en indigo (`.accent`), de rest blijft licht.
 *
 * @param {string[]} parts
 * @param {"h1"|"h2"|"h3"} as
 */
export default function Heading({ parts, as: Tag = "h2", className = "", ...rest }) {
  // Een los leesteken direct na de nadruk ("?", "." of "!") hoort bij de
  // nadruk, anders staat het als enige teken zwart achter een indigo zinsnede.
  const merged = [];
  parts.forEach((part, i) => {
    // Alleen als laatste deel, zodat de even/oneven-volgorde van de rest klopt.
    if (i === parts.length - 1 && i % 2 === 0 && i > 0 && /^[?!.]+$/.test(part)) merged[merged.length - 1] += part;
    else merged.push(part);
  });
  return (
    <Tag className={className} {...rest}>
      {merged.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="accent">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </Tag>
  );
}
