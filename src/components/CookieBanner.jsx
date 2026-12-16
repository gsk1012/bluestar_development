import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";

const STORAGE_KEY = "cookie_consent_v1";
const EASE = [0.23, 1, 0.32, 1];

function loadConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveConsent(prefs) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...prefs, savedAt: Date.now() })
  );
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: prefs.analytics ? "granted" : "denied",
      ad_storage: prefs.marketing ? "granted" : "denied",
    });
  }
}

function Toggle({ checked, onChange, disabled, id }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      id={id}
      onClick={() => !disabled && onChange(!checked)}
      className={[
        "relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 transition-colors duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        disabled
          ? "cursor-not-allowed border-brand bg-brand opacity-50"
          : checked
          ? "cursor-pointer border-brand bg-brand"
          : "cursor-pointer border-line-strong bg-bone",
      ].join(" ")}
    >
      <span
        className={[
          "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 mt-0.5",
          checked ? "translate-x-5" : "translate-x-0.5",
        ].join(" ")}
      />
    </button>
  );
}

export default function CookieBanner() {
  const { t } = useLanguage();
  const ck = t.cookie;

  // Opgeslagen keuze meteen bij de eerste render lezen (alleen in de browser;
  // de prerender op de server toont nooit een banner). main.jsx gebruikt
  // createRoot, dus er is geen hydratie die hiermee kan botsen.
  const [stored] = useState(() => (typeof window === "undefined" ? undefined : loadConsent()));
  const [phase, setPhase] = useState(stored === null ? "banner" : "hidden");
  const [hasConsent, setHasConsent] = useState(Boolean(stored));
  const [prefs, setPrefs] = useState({
    necessary: true,
    functional: stored?.functional ?? false,
    analytics: stored?.analytics ?? false,
    marketing: stored?.marketing ?? false,
  });
  const reduceMotion = useReducedMotion();

  // Een eerder gegeven toestemming doorgeven aan Google Consent Mode.
  useEffect(() => {
    if (stored && typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: stored.analytics ? "granted" : "denied",
        ad_storage: stored.marketing ? "granted" : "denied",
      });
    }
  }, [stored]);

  function acceptAll() {
    const all = { necessary: true, functional: true, analytics: true, marketing: true };
    setPrefs(all);
    saveConsent(all);
    setHasConsent(true);
    setPhase("hidden");
  }

  function declineAll() {
    const minimal = { necessary: true, functional: false, analytics: false, marketing: false };
    setPrefs(minimal);
    saveConsent(minimal);
    setHasConsent(true);
    setPhase("hidden");
  }

  function saveCustom() {
    saveConsent(prefs);
    setHasConsent(true);
    setPhase("hidden");
  }

  function toggle(id) {
    setPrefs((p) => ({ ...p, [id]: !p[id] }));
  }

  const slideUp = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 16 },
      };

  return (
    <>
      {/* Floating cookie button */}
      <AnimatePresence>
        {phase === "hidden" && hasConsent && (
          <motion.button
            key="fab"
            onClick={() => setPhase("settings")}
            aria-label={ck.fabAria}
            title={ck.fabTitle}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="cookie-fab group fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ground shadow-soft transition-colors duration-200 hover:border-brand hover:bg-brand"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-ink-soft transition-colors group-hover:text-white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="8.5" cy="10.5" r="1.5" fill="currentColor"/>
              <circle cx="13.5" cy="8" r="1" fill="currentColor"/>
              <circle cx="15" cy="13.5" r="1.5" fill="currentColor"/>
              <circle cx="10" cy="15" r="1" fill="currentColor"/>
              <path d="M17 7c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1z" fill="currentColor"/>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {phase === "settings" && (
          <motion.div
            key="backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[rgb(43_43_43/0.55)]"
            onClick={() => setPhase("hidden")}
          />
        )}
      </AnimatePresence>

      {/* Banner */}
      <AnimatePresence>
        {phase === "banner" && (
          <motion.div
            key="banner"
            role="dialog"
            aria-modal="true"
            aria-label={ck.dialogBanner}
            {...slideUp}
            transition={{ duration: 0.35, ease: EASE }}
            className="cookie-banner fixed bottom-0 left-0 right-0 z-50 p-0 md:p-4"
          >
            <div className="mx-auto max-w-4xl rounded-t-card border border-line bg-ground px-4 py-3 shadow-lift md:px-6 md:py-5 md:rounded-card">
              <p className="text-[0.8125rem] leading-snug text-ink md:text-[0.9375rem] md:leading-relaxed">
                {ck.bannerText}{" "}
                <a href="/privacybeleid" className="text-link">
                  {ck.privacyLabel}
                </a>{" "}
                {ck.bannerTextSuffix}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-4">
                <button
                  onClick={acceptAll}
                  className="btn btn-primary min-h-[2.75rem]"
                >
                  {ck.acceptAll}
                </button>
                <button
                  onClick={declineAll}
                  className="text-link text-[0.9375rem]"
                >
                  {ck.necessaryOnly}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings panel */}
      <AnimatePresence>
        {phase === "settings" && (
          <motion.div
            key="settings"
            role="dialog"
            aria-modal="true"
            aria-label={ck.dialogSettings}
            {...slideUp}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-[5.5rem] z-50 flex items-end justify-center p-3 sm:inset-0 sm:items-center sm:p-4"
          >
            <div className="flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-card bg-ground shadow-lift">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-line px-5 py-3 sm:px-6 sm:pb-4 sm:pt-5">
                <h2 className="text-lg font-bold tracking-normal">
                  {ck.settingsTitle}
                </h2>
                <button
                  onClick={() => setPhase("hidden")}
                  aria-label={ck.close}
                  className="-mr-1 rounded-full p-2 text-ink-soft transition-colors hover:bg-bone hover:text-ink"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Categories */}
              <div className="flex min-h-0 flex-col gap-4 overflow-y-auto overscroll-contain px-5 py-3 sm:max-h-[60vh] sm:gap-5 sm:px-6 sm:py-4">
                {ck.categories.map((cat, i) => (
                  <motion.div
                    key={cat.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: 0.08 + i * 0.055, ease: EASE }}
                    className="flex gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor={`cookie-${cat.id}`}
                        className="block text-[0.9375rem] font-semibold"
                      >
                        {cat.label}
                        {(cat.id === "necessary") && (
                          <span className="ml-2 text-sm font-normal text-ink-soft">
                            {ck.alwaysActive}
                          </span>
                        )}
                      </label>
                      <p className="mt-1 text-[0.8125rem] leading-snug text-ink-soft sm:text-sm sm:leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <div className="pt-0.5 shrink-0">
                      <Toggle
                        id={`cookie-${cat.id}`}
                        checked={(cat.id === "necessary") || prefs[cat.id]}
                        onChange={() => toggle(cat.id)}
                        disabled={(cat.id === "necessary")}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.08 + ck.categories.length * 0.055 }}
                className="cookie-actions flex items-center justify-between gap-x-2 whitespace-nowrap border-t border-line px-4 py-3 sm:justify-start sm:gap-x-5 sm:px-6 sm:py-4"
              >
                <button
                  onClick={saveCustom}
                  className="btn btn-primary min-h-[2.75rem]"
                >
                  {ck.saveChoice}
                </button>
                <button
                  onClick={acceptAll}
                  className="text-link text-[0.9375rem]"
                >
                  {ck.acceptAll}
                </button>
                <button
                  onClick={declineAll}
                  className="text-link text-[0.9375rem]"
                >
                  {ck.necessaryOnly}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
