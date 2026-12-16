const LAT = 47.5661563;
const LON = 7.6060876;
const D = 0.006;
const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${LON - D}%2C${LAT - D / 2}%2C${LON + D}%2C${LAT + D / 2}&layer=mapnik&marker=${LAT}%2C${LON}`;
const osm = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=17/${LAT}/${LON}`;

/** OpenStreetMap embed of the company address, with links to open it in map apps. */
export default function LocationMap({ address, query }: { address: string; query: string }) {
  const google = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  return (
    <figure className="location-map">
      <div className="location-map-frame">
        <iframe title={`Map showing ${address}`} src={embed} loading="lazy" referrerPolicy="no-referrer" />
      </div>
      <figcaption className="location-map-links">
        <a href={osm} target="_blank" rel="noopener noreferrer">Open in OpenStreetMap</a>
        <a href={google} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </figcaption>
    </figure>
  );
}
