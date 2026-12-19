import { useState } from "react";
import Heading from "../Heading";
import WebsitePreview from "./WebsitePreview";
import ServiceArt from "./ServiceArt";

// De illustratie reageert op de lijst. Alle uitleg blijft altijd leesbaar.
export default function Included({ page }) {
  const inc = page.included;
  const website = page.icon === "website";
  const [feature, setFeature] = useState(0);
  return (
    <section className="section" id="inbegrepen">
      <div className="wrap ed-included">
        <div className="ed-included__intro">
          <div>
            <Heading parts={inc.heading} />
            <p className="lead mt-5">{inc.lead}</p>
          </div>
          {website ? <WebsitePreview feature={feature} /> : <ServiceArt kind={page.icon} />}
        </div>
        <ul className="ed-included__list" onPointerLeave={website ? () => setFeature(0) : undefined}>
          {inc.items.map((item, i) => (
            <li key={item.title} onPointerEnter={website ? () => setFeature(i) : undefined}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
