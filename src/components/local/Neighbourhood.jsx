import { Link } from "react-router-dom";
import Heading from "../Heading";

// Schematische grachtengordel met links naar de drie tips.
const stops = [[20, 52], [49, 80], [79, 50]];

function Canals({ steps }) {
  const canals = "M-35 -20L58 132 185 239 405 206 590 23 M75 -20L142 105 223 171 375 146 558 -35 M172 -20L215 67 264 104 347 90 470 -32";
  return (
    <div className="relative mt-8 overflow-hidden rounded-card bg-bone">
      <svg viewBox="0 0 560 240" aria-hidden="true" className="block w-full">
        <g fill="none" stroke="white" strokeLinejoin="round">
          <path strokeWidth="7" d="M-20 134L310 4 569 164 M45 250L302 5 448 260 M220 260L302 5 352 256 M-5 218L223 -15 M356 257L560 56" />
          <path d={canals} strokeWidth="30" />
          <path d={canals} stroke="#c1d9ed" strokeWidth="16" />
          <path strokeWidth="9" d="M38 129l27-16M181 156l19-24M324 139l5 31M387 114l22 21M453 137l23 22" />
        </g>
      </svg>
      {steps.map(([title], i) => (
        <a key={title} className="buurt-pin" href={`#buurt-tip-${i}`}
          style={{ left: `${stops[i][0]}%`, top: `${stops[i][1]}%` }}
          aria-label={title}>
          <span>{i + 1}</span>
        </a>
      ))}
    </div>
  );
}

export default function Neighbourhood({ tip }) {
  return (
    <section className="section" id="buurt">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <div>
          <Heading parts={tip.heading} />
          <p className="lead mt-5">{tip.text}</p>
          <Canals steps={tip.steps} />
        </div>
        <div>
          <ol className="divide-y divide-line">
            {tip.steps.map(([title, text], i) => (
              <li key={title} id={`buurt-tip-${i}`} tabIndex={-1}
                className="scroll-mt-[calc(var(--header-height)+2rem)] py-6 first:pt-0">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft sm:text-lg">{text}</p>
              </li>
            ))}
          </ol>
          <Link to="/blog/website-vindbaar-maken-in-google" className="text-link">{tip.link}</Link>
        </div>
      </div>
    </section>
  );
}
