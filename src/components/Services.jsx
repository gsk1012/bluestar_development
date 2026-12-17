import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import Heading from "./Heading";

/*
 * De sectie na de hero: links de kop en één korte alinea, rechts een foto
 * in de huisvorm: rechte zijden en twee tegenover elkaar liggende buitenmaatse
 * hoeken (zoals het manifest- en contactblok). Geen lijst, geen kaarten, geen
 * iconen.
 * De losse diensten staan op /diensten.
 */
export default function Services() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section id="diensten" className="section">
      <div className="wrap">
        <div className="home-svc">
          <div className="home-svc__text">
            <Heading parts={s.heading} />
            <p className="lead">{s.subheading}</p>
            {s.more.map((txt) => (
              <p key={txt} className="lead">
                {txt}
              </p>
            ))}
            <Link to="/diensten" className="text-link home-svc__all">
              {s.all}
            </Link>
          </div>

          <div className="home-svc__photo" aria-hidden="true">
            <img
              src="/team/samenwerken.webp"
              width="1024"
              height="768"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
