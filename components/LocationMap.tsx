'use client';

import { useState } from 'react';

const LAT = 47.5661563;
const LON = 7.6060876;
const D = 0.006;
const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${LON - D}%2C${LAT - D / 2}%2C${LON + D}%2C${LAT + D / 2}&layer=mapnik&marker=${LAT}%2C${LON}`;
const osm = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=17/${LAT}/${LON}`;

/**
 * Click-to-load map: nothing is requested from OpenStreetMap until the visitor asks,
 * so the page itself still sends no data to third parties.
 */
export default function LocationMap({ address, query }: { address: string; query: string }) {
  const [on, setOn] = useState(false);
  const google = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  return (
    <figure className="location-map">
      <div className="location-map-frame">
        {on ? (
          <iframe title={`Map showing ${address}`} src={embed} loading="lazy" referrerPolicy="no-referrer" />
        ) : (
          <button type="button" className="location-map-load" onClick={() => setOn(true)}>
            <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
            <span className="location-map-title">Show map</span>
            <span className="location-map-note">Loads a map from OpenStreetMap</span>
          </button>
        )}
      </div>
      <figcaption className="location-map-links">
        <a href={osm} target="_blank" rel="noopener noreferrer">Open in OpenStreetMap</a>
        <a href={google} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </figcaption>
    </figure>
  );
}
