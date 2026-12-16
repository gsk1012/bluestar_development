import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { WhatsappLogo } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { PHONE } from "../data/sitePages";
import { isDarkAt } from "../lib/isDarkAt";

// Internationaal formaat zonder plus of nul: 0686477249 → 31686477249.
const WHATSAPP_NUMBER = `31${PHONE.tel.slice(1)}`;

// Een tabblad aan de linkerrand, op elke pagina zodra je voorbij de hero bent, dat een WhatsApp-gesprek
// opent met een voorgeschreven eerste zin. Het zit in het midden van de rand,
// zodat het niet botst met het cookie-icoon (rechtsonder) of de cookiemelding.
export default function MessageTab() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const [entered, setEntered] = useState(false);
  const [onDark, setOnDark] = useState(false);
  // Op een telefoon zit het tabblad half buiten beeld: de eerste tik schuift
  // het uit, de tweede opent WhatsApp.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const close = () => setOpen(false);
    const onScroll = () => Math.abs(window.scrollY - startY) > 40 && close();
    const onPointer = (e) => !e.target.closest?.(".message-tab") && close();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // e.detail is 0 bij Enter: toetsenbordgebruikers zien het tabblad al
  // uitgeschoven door de focus en gaan meteen door.
  const onClick = (e) => {
    if (!open && e.detail !== 0 && window.matchMedia("(max-width: 639px)").matches) {
      e.preventDefault();
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // De hero blijft schoon: pas als de bezoeker verder scrolt, schuift het
      // tabblad binnen (en terug naar boven weer weg).
      setEntered(window.scrollY > window.innerHeight * 0.6);
      // Op een donker vlak (de indigo hero) wordt het tabblad wit.
      setOnDark(isDarkAt(8, window.innerHeight / 2, ".message-tab"));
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
      onClick={onClick}
      data-open={open || undefined}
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
