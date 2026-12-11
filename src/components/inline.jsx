import { Link } from "react-router-dom";

// **vet** en [tekst](/pad) in lopende tekst; interne paden worden een router-link.
// Gedeeld door Prose en FAQ.
export function inline(text, dark = false) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={i} className={`font-semibold ${dark ? "text-white" : "text-ink"}`}>{bold[1]}</strong>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) {
      const [, label, href] = link;
      const cls = dark ? "text-link !text-white" : "text-link";
      if (href.startsWith("/")) return <Link key={i} to={href} className={cls}>{label}</Link>;
      const external = /^https?:/.test(href);
      return (
        <a key={i} href={href} className={cls} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
          {label}
        </a>
      );
    }
    return part;
  });
}
