import { useState } from "react";
import { FacebookLogo, InstagramLogo, LinkedinLogo, WhatsappLogo } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";

const cls =
  "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong px-4 text-[0.9375rem] font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-brand";

/*
 * Deelknoppen onder een artikel. Gewone links, dus geen scripts of cookies van
 * derden. Instagram heeft geen deel-link: op een telefoon openen we het
 * deelmenu (waar Instagram in staat), anders kopiëren we de link.
 */
export default function ShareLinks({ url, title }) {
  const { t } = useLanguage();
  const b = t.blog;
  const [status, setStatus] = useState("");
  const u = encodeURIComponent(url);
  const links = [
    ["WhatsApp", WhatsappLogo, `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`],
    ["Facebook", FacebookLogo, `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["LinkedIn", LinkedinLogo, `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ];

  const instagram = async () => {
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus(b.shareCopied);
    } catch (error) {
      // Zelf het deelmenu sluiten is geen fout.
      if (error?.name !== "AbortError") setStatus(url);
    }
  };

  return (
    <div className="mt-12 border-t border-line pt-6">
      <p className="font-semibold">{b.share}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map(([name, Icon, href]) => (
          <li key={name}>
            <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
              <Icon size={20} aria-hidden="true" />
              {name}
            </a>
          </li>
        ))}
        <li>
          <button type="button" className={cls} onClick={instagram}>
            <InstagramLogo size={20} aria-hidden="true" />
            Instagram
          </button>
        </li>
      </ul>
      <p className="mt-2 text-sm text-ink-soft" role="status">{status}</p>
    </div>
  );
}
