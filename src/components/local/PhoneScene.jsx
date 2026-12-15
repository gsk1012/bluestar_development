import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, InstagramLogo, MapPin } from "@phosphor-icons/react";
import { useLanguage } from "../../i18n/LanguageContext";
import useFitTitle from "./useFitTitle";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * De site in actie (branchepagina's): een gepinde scène op bone met
 * een in dunne lijnen getekende telefoon. Daarin speelt een voorbeeldsite van
 * een verzonnen zaak zich af terwijl de bezoeker scrolt; naast de telefoon
 * wisselt per stap één korte regel mee. Laat zien wat je krijgt in plaats van
 * het te beschrijven.
 *
 * De voorbeeldsite is echte HTML (geen afbeelding), aria-hidden: de regels
 * ernaast vertellen hetzelfde. Zonder script of met verminderde beweging staat
 * de telefoon stil bovenaan de site en staan alle regels onder elkaar.
 */

function Frame() {
  return (
    <svg className="phone__frame" viewBox="0 0 300 620" aria-hidden="true">
      <rect className="phone__ink" x="1" y="1" width="298" height="618" rx="44" />
      <rect className="phone__ink phone__ink--faint" x="10" y="10" width="280" height="600" rx="36" />
      <rect className="phone__ink" x="122" y="22" width="56" height="15" rx="7.5" />
      <path className="phone__ink" d="M-4 132V170M-4 188V238M304 178V246" />
    </svg>
  );
}

// Een "foto" van geknipt werk: een vlak met een paar lijnen, geen stockfoto.
const STRANDS = [
  "M8 70C20 40 34 30 52 26M14 78C28 50 44 42 62 40M22 86C34 64 52 56 70 56",
  "M10 20C30 34 40 56 42 84M24 16C44 32 54 52 58 82M40 14C58 30 66 50 72 76",
  "M6 50C26 44 46 52 74 40M6 62C28 58 48 64 74 54M6 74C30 72 50 76 74 68",
  "M40 8C24 30 22 56 34 86M52 8C38 30 36 58 46 86",
  "M10 30C30 22 52 28 70 18M12 46C32 40 52 46 72 36",
  "M14 84C18 56 30 34 58 18M30 88C32 64 42 46 66 34",
];

// Salon en schilder delen deze opbouw: kop, lijst, knop met paneel, werk.
function Salon({ s }) {
  return (
    <>
      <div className="phone__page">
        <div className="ex-bar">
          <span className="ex-bar__name">{s.name}</span>
          <span className="ex-burger" />
        </div>
        <div className="ex-hero ex-hero--salon">
          <p className="ex-hero__title">{s.tagline}</p>
          <p className="ex-hero__meta">{s.open}</p>
        </div>
        <div className="ex-sec" data-stop="prices">
          <p className="ex-h">{s.prices}</p>
          <ul className="ex-rows">
            {s.rows.map(([name, price]) => (
              <li key={name}>
                <span>{name}</span>
                <span className="ex-rows__price">{price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="ex-sec" data-stop="work">
          <p className="ex-h">{s.work}</p>
          <div className="ex-grid">
            {STRANDS.map((d, i) => (
              <svg key={i} className={`ex-tile ex-tile--${i}`} viewBox="0 0 80 96">
                <path d={d} />
              </svg>
            ))}
          </div>
          <p className="ex-more">
            <InstagramLogo weight="regular" />
            {s.instagram}
          </p>
        </div>
        <div className="ex-sec">
          <p className="ex-h">{s.visit}</p>
          <p className="ex-small">
            <MapPin weight="regular" /> {s.address}
          </p>
          <p className="ex-small">{s.hours}</p>
        </div>
      </div>
      <div className="ex-dock">
        <span className="ex-btn ex-btn--accent">
          {s.book}
          <span className="ex-ripple" />
        </span>
      </div>
      <div className="ex-sheet">
        <span className="ex-sheet__grip" />
        <p className="ex-sheet__title">{s.leaving}</p>
        <p className="ex-small">{s.leavingNote}</p>
        <span className="ex-sheet__go">
          {s.open2}
          <ArrowUpRight weight="bold" />
        </span>
      </div>
    </>
  );
}

function Restaurant({ s }) {
  return (
    <>
      <div className="phone__page">
        <div className="ex-bar">
          <span className="ex-bar__name">{s.name}</span>
          <span className="ex-bar__cta">{s.reserveShort}</span>
        </div>
        <div className="ex-hero ex-hero--kade">
          <p className="ex-hero__title">{s.tagline}</p>
          <p className="ex-hero__meta">{s.open}</p>
        </div>
        <div className="ex-sec" data-stop="menu">
          <p className="ex-h">{s.menu}</p>
          {s.courses.map((course) => (
            <div key={course.title} className="ex-course">
              <p className="ex-course__title">{course.title}</p>
              <ul className="ex-dishes">
                {course.dishes.map((d) => (
                  <li key={d.name}>
                    <span className="ex-dishes__row">
                      <span>{d.name}</span>
                      <span className="ex-rows__price">{d.price}</span>
                    </span>
                    <span className="ex-tags">
                      {d.allergens.map((a) => (
                        <span key={a} className="ex-tag">
                          {a}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="ex-sec ex-book" data-stop="book">
          <p className="ex-h">{s.reserve}</p>
          <p className="ex-label">{s.day}</p>
          <div className="ex-chips">
            {s.days.map((d, i) => (
              <span key={d} className="ex-chip" data-pick={i === 1 ? "day" : undefined}>
                {d}
                {i === 1 && <span className="ex-chip__on">{d}</span>}
              </span>
            ))}
          </div>
          <p className="ex-label">{s.guests}</p>
          <div className="ex-stepper">
            <span className="ex-stepper__btn">-</span>
            <span className="ex-stepper__window">
              <span className="ex-stepper__roll">
                <span>2</span>
                <span>3</span>
                <span>4</span>
              </span>
            </span>
            <span className="ex-stepper__btn ex-stepper__plus">+</span>
          </div>
          <p className="ex-label">{s.time}</p>
          <div className="ex-chips">
            {s.times.map((t, i) => (
              <span key={t} className="ex-chip" data-pick={i === 1 ? "time" : undefined}>
                {t}
                {i === 1 && <span className="ex-chip__on">{t}</span>}
              </span>
            ))}
          </div>
          <span className="ex-btn ex-btn--accent ex-book__go">
            {s.reserveButton}
            <span className="ex-ripple" />
          </span>
        </div>
      </div>
      <div className="ex-done">
        <svg className="ex-done__check" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="21" />
          <path d="M15 24.5L21.5 31L33.5 18" />
        </svg>
        <p className="ex-done__title">{s.confirmed}</p>
        <p className="ex-small">{s.confirmedNote}</p>
      </div>
    </>
  );
}

export default function PhoneScene({ kind, story }) {
  const root = useRef(null);
  const title = useRef(null);
  useFitTitle(title);
  const { t, lang } = useLanguage();
  const copy = t.localPage[kind];

  useGSAP(
    () => {
      const el = root.current;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(el);
        const page = q(".phone__page")[0];
        const lines = q(".demo__line");
        // Hoe ver de site moet schuiven om een sectie bovenin het scherm te zetten
        // (.phone__page is position: relative, dus offsetTop telt vanaf de site).
        const bottom = () => -(page.scrollHeight - page.parentElement.clientHeight);
        const to = (stop) => () => Math.max(-(q(`[data-stop="${stop}"]`)[0].offsetTop - 6), bottom());

        // Een lijn die zich tekent: streep en gat zo lang als het pad zelf.
        const undrawn = {
          strokeDasharray: (_, p) => p.getTotalLength(),
          strokeDashoffset: (_, p) => p.getTotalLength(),
        };

        el.classList.add("is-live");
        let current = -1;
        const setLine = (i) => {
          if (i === current) return;
          current = i;
          lines.forEach((li, n) => li.classList.toggle("is-now", n === i));
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${window.innerHeight * 3}`,
            pin: q(".demo__stage")[0],
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
          onUpdate() {
            const time = this.time();
            const marks = ["s1", "s2", "s3"].map((l) => this.labels[l]);
            setLine(marks.filter((m) => time >= m).length);
          },
        });

        // Stap 1: de telefoon tekent zich, de site staat bovenaan.
        tl.fromTo(q(".phone__ink"), undrawn, { strokeDashoffset: 0, duration: 0.9, stagger: 0.12, ease: "power1.inOut" })
          .fromTo(q(".phone__screen"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.5)
          .to({}, { duration: 0.6 });

        if (kind !== "restaurant") {
          const ripple = q(".ex-dock .ex-ripple");
          const sheet = q(".ex-sheet");
          tl.addLabel("s1")
            .to(page, { y: to("prices"), duration: 0.8, ease: "power2.inOut" })
            .to({}, { duration: 0.9 })
            .addLabel("s2")
            .fromTo(q(".ex-dock .ex-btn"), { scale: 1 }, { scale: 0.95, duration: 0.15, yoyo: true, repeat: 1 })
            .fromTo(ripple, { scale: 0, autoAlpha: 0.5 }, { scale: 1, autoAlpha: 0, duration: 0.4, ease: "power2.out" }, "<")
            .fromTo(sheet, { yPercent: 110, autoAlpha: 1 }, { yPercent: 0, duration: 0.45, ease: "power3.out" })
            .to({}, { duration: 0.9 })
            .to(sheet, { yPercent: 110, duration: 0.35, ease: "power2.in" })
            .addLabel("s3")
            .to(page, { y: to("work"), duration: 0.8, ease: "power2.inOut" })
            .fromTo(q(".ex-tile"), { autoAlpha: 0.2 }, { autoAlpha: 1, duration: 0.4, stagger: 0.06 }, "<0.3")
            .to(page, { y: bottom, duration: 0.6, ease: "power1.inOut" })
            .to({}, { duration: 0.6 });
        } else {
          tl.addLabel("s1")
            .to(page, { y: to("menu"), duration: 0.5, ease: "power2.inOut" })
            .to(page, { y: () => to("menu")() - q('[data-stop="menu"]')[0].offsetHeight * 0.55, duration: 1.1 })
            .addLabel("s2")
            .to(page, { y: to("book"), duration: 0.5, ease: "power2.inOut" })
            .fromTo(q('[data-pick="day"] .ex-chip__on'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 })
            .to(q(".ex-stepper__plus"), { scale: 0.88, duration: 0.08, yoyo: true, repeat: 3 }, "+=0.1")
            .fromTo(q(".ex-stepper__roll"), { yPercent: 0 }, { yPercent: -66.667, duration: 0.3, ease: "steps(2)" }, "<")
            .fromTo(q('[data-pick="time"] .ex-chip__on'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, "+=0.15")
            .fromTo(q(".ex-book__go"), { scale: 1 }, { scale: 0.95, duration: 0.12, yoyo: true, repeat: 1 }, "+=0.2")
            .fromTo(q(".ex-book__go .ex-ripple"), { scale: 0, autoAlpha: 0.5 }, { scale: 1, autoAlpha: 0, duration: 0.35 }, "<")
            .addLabel("s3")
            .fromTo(q(".ex-done"), { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, duration: 0.45, ease: "power3.out" })
            .fromTo(q(".ex-done__check *"), undrawn, { strokeDashoffset: 0, duration: 0.4, stagger: 0.15, ease: "power1.out" })
            .to({}, { duration: 0.9 });
        }

        setLine(0);
        return () => el.classList.remove("is-live");
      });
    },
    // Bij een taalwissel vervangt React de tekstelementen: bouw de scène dan opnieuw op.
    { scope: root, dependencies: [lang], revertOnUpdate: true }
  );

  return (
    <section ref={root} className={`demo demo--${kind}`} aria-labelledby={`demo-${kind}`}>
      <div className="demo__stage">
        <div className="wrap demo__inner">
          <figure className="demo__phone">
            <div className="phone">
              <Frame />
              <div className={`phone__screen ex ex--${kind}`} aria-hidden="true">
                {/* Een vaste mobiele viewport van 360 px, als geheel geschaald naar het scherm. */}
                <div className="ex-viewport">{kind === "restaurant" ? <Restaurant s={copy} /> : <Salon s={copy} />}</div>
              </div>
            </div>
            <figcaption className="demo__caption">{copy.caption}</figcaption>
          </figure>

          <div className="demo__text">
            <h2 ref={title} id={`demo-${kind}`} className="demo__title">
              {/* Elk deel is een eigen regel; het tweede is de nadruk. */}
              {story.heading.filter(Boolean).map((part, i) => (
                <span key={part} data-line className={i % 2 ? "accent" : undefined}>
                  {part.trim()}{" "}
                </span>
              ))}
            </h2>
            <ol className="demo__lines">
              {story.steps.map((line) => (
                <li key={line} className="demo__line">
                  {line}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="demo__hint" aria-hidden="true">
          {t.localPage.scrollHint}
          <ArrowDown size={16} weight="bold" />
        </p>
      </div>
    </section>
  );
}
