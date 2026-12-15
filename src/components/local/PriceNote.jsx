import { inline } from "../inline";

/*
 * Wat het kost, in één zin (lokale en branchepagina's). Geen tabel of kaarten:
 * de bedragen staan vet in de zin, de links naar /prijzen en verder eronder.
 * `price.text` en `price.links` komen uit data/servicePages.js.
 */
export default function PriceNote({ price }) {
  return (
    <section className="section price-note">
      <div className="wrap price-note__inner">
        <h2 className="sr-only">{price.label}</h2>
        <div>
          <p className="price-note__text">{inline(price.text)}</p>
          <p className="price-note__links">{inline(price.links)}</p>
        </div>
      </div>
    </section>
  );
}
