import { useState } from "react";
import { Check, Checks, CircleNotch } from "@phosphor-icons/react";
import Heading from "./Heading";

export default function AboutMoments({ compare }) {
  const [selected, setSelected] = useState(0);
  const row = compare.rows[selected];
  const v = compare.visuals;
  const visuals = [
    <QuoteVisual key="quote" v={v.quote} />,
    <ContactVisual key="contact" v={v.contact} />,
    <DesignVisual key="design" v={v.design} />,
    <SpeedVisual key="speed" v={v.speed} />,
    <AfterVisual key="after" v={v.after} />,
  ];

  return (
    <section id="verschil" className="section" aria-labelledby="verschil-title">
      <div className="wrap">
        <Heading id="verschil-title" parts={compare.heading} />
        <p className="lead mt-4">{compare.lead}</p>
        <div className="about-choices" role="group" aria-label={compare.switchLabel}>
          {compare.rows.map(({ topic }, i) => (
            <button type="button" key={topic} aria-pressed={selected === i} onClick={() => setSelected(i)}>
              {topic}
            </button>
          ))}
        </div>
        <div className="about-comparison" aria-live="polite" aria-atomic="true">
          {["usual", "ours"].map(side => (
            <article key={side} className={side === "ours" ? "flip is-ours" : "flip"}>
              <div className="flip-stage" aria-hidden="true">{visuals[selected]}</div>
              <h3>{compare.columns[side]}</h3>
              <p>{row[side]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── De illustraties ─────────────────────────────────────────────────────── */
/* Elke illustratie bevat beide toestanden; .u-only en .o-only wisselen via de
   klasse .is-ours op de sectie. Alles is decoratief (aria-hidden op de kaart). */

function QuoteVisual({ v }) {
  return (
    <div className="v-quote">
      <div className="v-quote__paper">
        <p className="v-quote__title">
          {v.title}
          <i />
        </p>
        <ul className="v-quote__lines">
          <li>
            <i style={{ "--w": "62%" }} />
            <b />
          </li>
          <li>
            <i style={{ "--w": "46%" }} />
            <b />
          </li>
          <li className="v-quote__extra">
            <span className="v-swap">
              <i className="o-only" style={{ "--w": "54%" }} />
              <em className="u-only">{v.extra}</em>
            </span>
            <b />
          </li>
        </ul>
        <p className="v-quote__total">
          <span>{v.total}</span>
          <span className="v-swap v-swap--end">
            <em className="v-quote__unknown u-only">€ ?</em>
            <span className="v-quote__known o-only">
              <Check size={12} weight="bold" />
              <b />
            </span>
          </span>
        </p>
      </div>
      <span className="v-quote__stamp o-only">{v.stamp}</span>
    </div>
  );
}

function ContactVisual({ v }) {
  return (
    <div className="v-contact">
      <div className="v-contact__many u-only">
        <ul>
          {v.roles.map((role, k) => (
            <li key={role} className="v-person" style={{ "--k": k }}>
              <span className="v-avatar" data-tone={k}>
                {role.charAt(0)}
              </span>
              <span className="v-person__text">
                <b>{role}</b>
                <i />
              </span>
            </li>
          ))}
        </ul>
        <span className="v-contact__again">{v.again}</span>
      </div>

      <div className="v-contact__one o-only">
        <div className="v-person v-person--one">
          <span className="v-avatar v-avatar--brand">GS</span>
          <span className="v-person__text">
            <b>{v.name}</b>
            <small>{v.role}</small>
          </span>
          <span className="v-person__check">
            <Check size={13} weight="bold" />
          </span>
        </div>
      </div>
    </div>
  );
}

function DesignVisual({ v }) {
  return (
    <div className="v-site">
      <div className="v-site__bar">
        <i />
        <i />
        <i />
      </div>
      <div className="v-site__view">
        <div className="v-tpl u-only">
          <div className="v-tpl__hero">
            <span className="v-tpl__logo">{v.logo}</span>
            <i />
          </div>
          <div className="v-tpl__cols">
            <i />
            <i />
            <i />
          </div>
          <span className="v-site__tag">{v.template}</span>
        </div>

        <div className="v-own o-only">
          <div className="v-own__hero">
            <div className="v-own__copy">
              <i />
              <i />
              <b />
            </div>
            <span className="v-own__chevron" />
            <span className="v-own__dot" />
          </div>
          <div className="v-own__row">
            <i />
            <i />
          </div>
          <span className="v-site__tag v-site__tag--own">{v.own}</span>
        </div>
      </div>
    </div>
  );
}

function SpeedVisual({ v }) {
  return (
    <div className="v-speed">
      <div className="v-speed__dial">
        <svg viewBox="0 0 120 120" className="v-speed__gauge">
          <circle cx="60" cy="60" r="50" pathLength="100" className="v-speed__track" />
          <circle cx="60" cy="60" r="50" pathLength="100" className="v-speed__ring" />
        </svg>
        <span className="v-speed__num o-only" />
        <CircleNotch size={26} weight="bold" className="v-speed__spin u-only" />
      </div>
      <p className="v-swap v-speed__cap">
        <span className="u-only">{v.loading}</span>
        <span className="o-only">{v.score}</span>
      </p>
    </div>
  );
}

function AfterVisual({ v }) {
  return (
    <div className="v-after">
      <div className="v-after__chat u-only">
        <p className="v-after__bubble">{v.message}</p>
        <p className="v-after__status">
          <Checks size={13} weight="bold" />
          {v.status}
        </p>
      </div>

      <div className="v-after__cal o-only">
        <div className="v-after__days">
          {Array.from({ length: 30 }, (_, d) => (
            <i key={d} style={{ "--d": d }} />
          ))}
        </div>
        <p className="v-after__label">
          <b>{v.days}</b>
          <span>{v.then}</span>
        </p>
      </div>
    </div>
  );
}
