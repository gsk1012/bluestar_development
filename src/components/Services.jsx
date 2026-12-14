import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import Heading from "./Heading";

/*
 * De diensten als één doorlopend verhaal van nacht naar dag. Links het
 * nachtvlak (de lucht van de hero) met de kop erin: wat we bouwen, een website of een
 * web-applicatie. Het vlak eindigt in de merkpijl, die naar rechts wijst
 * (op mobiel naar beneden) en de livegang markeert. Daarachter, in het
 * daglicht: wat doorloopt, hosting en onderhoud. Geen kaarten of iconen:
 * de woorden en de ene pijlvorm dragen het blok. Elke dienst linkt naar
 * zijn eigen pagina.
 */
const BUILD = [
  { key: "website", href: "/website-laten-maken" },
  { key: "webapp", href: "/webapplicatie-laten-maken" },
];

const RUN = [
  { key: "hosting", href: "/website-onderhoud#hosting" },
  { key: "maintenance", href: "/website-onderhoud" },
];

function Item({ item, href, termLabel }) {
  return (
    <li>
      <Link to={href} className="home-svc__item">
        <span className="home-svc__title">{item.title}</span>
        <span className="home-svc__desc">{item.desc}</span>
        <span className="home-svc__term">
          <span className="sr-only">{termLabel}: </span>
          {item.term}
        </span>
      </Link>
    </li>
  );
}

export default function Services() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section id="diensten" className="band band--arrow section">
      <div className="band__lanes" aria-hidden="true">
        <span className="band__lane band__lane--one" />
        <span className="band__lane band__lane--two" />
      </div>

      <div className="wrap relative">
        <div className="home-svc">
          <div className="home-svc__night">
            <div className="home-svc__head">
              <Heading parts={s.heading} />
            </div>
            <ul className="home-svc__list home-svc__list--build">
              {BUILD.map(({ key, href }) => (
                <Item key={key} item={s.items[key]} href={href} termLabel={s.termLabel} />
              ))}
            </ul>
          </div>

          <div className="home-svc__day">
            <ul className="home-svc__list">
              {RUN.map(({ key, href }) => (
                <Item key={key} item={s.items[key]} href={href} termLabel={s.termLabel} />
              ))}
            </ul>
            <Link to="/diensten" className="text-link home-svc__all">
              {s.all}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
