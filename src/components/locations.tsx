import { company } from "@/lib/content";
export function Locations() {
  return (
    <div className="locations">
      {[
        {
          title: "New Delhi",
          subtitle: "HEAD OFFICE",
          address: company.address,
          phone: "+911127555459",
          display: company.phone,
        },
        {
          title: "Roorkee",
          subtitle: "MANUFACTURING",
          address: company.factory,
          phone: "+911332235332",
          display: "+91-1332-235332 / 333",
        },
        {
          title: "Chittoor",
          subtitle: "GLOBAL FARM FRESH PVT. LTD.",
          address: company.subsidiary,
          phone: "",
          display: "",
        },
      ].map((l) => (
        <article className="location" key={l.title}>
          <span className="eyebrow">{l.subtitle}</span>
          <h3>{l.title}</h3>
          <p>{l.address}</p>
          {l.title === "Chittoor" && (
            <p>Subsidiary unit of Jadli Foods (India) Pvt. Ltd.</p>
          )}
          {l.phone && <a href={`tel:${l.phone}`}>{l.display}</a>}
          <br />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}`}
            target="_blank"
            rel="noreferrer"
          >
            View location on Google Maps ↗
          </a>
        </article>
      ))}
    </div>
  );
}
