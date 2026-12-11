import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { WhatsappLogo } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { PHONE } from "../data/sitePages";

// Internationaal formaat zonder plus of nul: 0686477249 → 31686477249.
const WHATSAPP_NUMBER = `31${PHONE.tel.slice(1)}`;

// Ligt het tabblad op een donker vlak (de indigo hero, de skyline-koppen)?
// Dan wordt het wit, anders lost indigo op indigo op. We nemen de eerste
// ondoorzichtige achtergrond onder het punt, het tabblad zelf niet meegerekend.
function isDarkAt(x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest(".message-tab")) continue;
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!m || (m.length === 4 && +m[3] === 0)) continue;
    const [r, g, b] = m.map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140;
  }
  return false;
}

// Een tabblad aan de linkerrand, op elke pagina zodra je voorbij de hero bent, dat een WhatsApp-gesprek
// opent met een voorgeschreven eerste zin. Het zit in het midden van de rand,
// zodat het niet botst met het cookie-icoon (rechtsonder) of de cookiemelding.
export default function MessageTab() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const [entered, setEntered] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // De hero blijft schoon: pas als de bezoeker verder scrolt, schuift het
      // tabblad binnen (en terug naar boven weer weg).
      setEntered(window.scrollY > window.innerHeight * 0.6);
      setOnDark(isDarkAt(8, window.innerHeight / 2));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.messageTab.prefill)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="message-tab"
      data-hidden={!entered || undefined}
      data-on-dark={onDark || undefined}
      aria-hidden={!entered || undefined}
      tabIndex={entered ? undefined : -1}
      aria-label={t.messageTab.aria}
    >
      <span className="message-tab__long">{t.messageTab.label}</span>
      <span className="message-tab__short" aria-hidden="true">{t.messageTab.short}</span>
      <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
    </a>
  );
}
