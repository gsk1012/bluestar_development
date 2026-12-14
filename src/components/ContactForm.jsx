import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";
import { validateContactForm } from "../lib/validation";
import { INTENT_EVENT, takePendingIntent } from "../lib/intent";
import { useLanguage } from "../i18n/LanguageContext";

const EMAIL = "info@bluestardevelopment.nl";

const emptyForm = { name: "", email: "", message: "" };

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-semibold text-accent-text">
      {message}
    </p>
  );
}

/**
 * Het contactformulier in zijn witte kaart: velden, validatie, verzenden naar
 * /api/contact en de succes- en foutmelding. Gedeeld door het slotblok (Contact)
 * en de contactpagina, zodat het gedrag op beide plekken identiek is.
 *
 * @param {string} [className] - extra klassen voor de kaart (bijv. schaduw)
 * @param {boolean} [onSky] - direct op de nachtlucht (hero van /contact): geen witte kaart
 */
export default function ContactForm({ className = "", onSky = false }) {
  const { t } = useLanguage();
  const c = t.contact;

  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  // Een keuze bij de diensten of prijzen vult het bericht alvast in,
  // tenzij de bezoeker zelf al iets heeft getypt.
  useEffect(() => {
    const apply = (message) => {
      if (!message) return;
      setValues((prev) => (prev.message.trim() ? prev : { ...prev, message: message + " " }));
    };
    apply(takePendingIntent());
    const onIntent = (e) => {
      takePendingIntent();
      apply(e.detail);
    };
    window.addEventListener(INTENT_EVENT, onIntent);
    return () => window.removeEventListener(INTENT_EVENT, onIntent);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          subject: c.emailSubject,
          source: "website",
          company: e.target.company?.value || "",
        }),
      });
      if (res.ok) {
        setStatus("ok");
        setValues(emptyForm);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className={
        onSky
          ? `contact-form--sky rounded-card p-[clamp(1.5rem,3vw,2.75rem)] lg:rounded-panel ${className}`
          : `rounded-card bg-ground p-[clamp(1.5rem,3vw,2.75rem)] text-ink lg:rounded-panel ${className}`
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "ok" ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[22rem] flex-col items-center justify-center text-center"
          >
            <CheckCircle size={44} weight="fill" className="text-brand" aria-hidden="true" />
            <p className="mt-4 text-xl font-bold">{c.successTitle}</p>
            <p className="mt-2 max-w-sm text-ink-soft">{c.successBody}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 1, 1] }}
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            {/* Honeypot tegen spam: onzichtbaar voor mensen, vaak ingevuld door bots */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold">
                  {c.nameLabel}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  placeholder={c.namePlaceholder}
                  className="field mt-1.5"
                />
                <FieldError id="name-error" message={errors.name} />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold">
                  {c.emailLabel}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  placeholder={c.emailPlaceholder}
                  className="field mt-1.5"
                />
                <FieldError id="email-error" message={errors.email} />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold">
                {c.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                aria-invalid={errors.message ? "true" : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
                placeholder={c.messagePlaceholder}
                className="field mt-1.5"
              />
              <FieldError id="message-error" message={errors.message} />
            </div>

            <div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary btn-large mt-1 w-full"
              >
                {status === "sending" ? c.sending : c.submit}
              </button>
            </div>

            {status === "error" && (
              <p
                role="alert"
                className="rounded-inner bg-accent-tint px-4 py-3 text-[0.9375rem] leading-relaxed text-accent-text"
              >
                {c.error}{" "}
                <a href={`mailto:${EMAIL}`} className="font-semibold underline">
                  {EMAIL}
                </a>{" "}
                {c.errorSuffix}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
