import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { projects } from "../data/projects";
import Heading from "./Heading";

/**
 * Eén uitgelichte review: kop links, quote groot rechts. Geen screenshot,
 * want het werk zelf staat al in de sectie "Werk waar we trots op zijn".
 */
export default function Testimonials() {
  const { t } = useLanguage();
  const te = t.testimonials;
  const item = te.items[0];
  const project = projects.find((p) => p.slug === item.project);

  return (
    <section id="reviews" className="band section">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
          <div>
            <Heading parts={te.heading} />
            <p className="lead mt-4 max-w-[32rem]">{te.subheading}</p>
          </div>

          <figure className="rounded-card bg-ground p-[clamp(1.75rem,4vw,3.5rem)] shadow-soft">
            <blockquote className="text-pretty text-[clamp(1.5rem,1.15rem+1.2vw,2.25rem)] font-normal leading-[1.3] tracking-[-0.02em]">
              <span aria-hidden="true" className="-ml-[0.45em] text-brand">“</span>
              {item.quote}
              <span aria-hidden="true" className="text-brand">”</span>
            </blockquote>

            <figcaption className="mt-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-line pt-6">
              <div>
                <span className="block font-bold">{item.name}</span>
                <span className="block text-[0.9375rem] text-ink-soft">{item.role}</span>
              </div>
              {project && (
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="group inline-flex items-center gap-2 text-[0.9375rem] font-bold text-brand"
                >
                  {te.caseLink}
                  <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              )}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
