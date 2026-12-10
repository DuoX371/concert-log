import data from "../data/concerts.json";
import Years from "./Years";
import { country } from "./countries";

const FIRST_YEAR = 2022;

export default function Home() {
  const concerts = [...data.concerts].sort((a, b) => b.date.localeCompare(a.date));
  const byYear = { ...Object.groupBy(concerts, (c) => c.date.slice(0, 4)) }; // plain object so it can go to a client component
  // every year from 2022 to now, newest first, even years with no shows
  const years = Array.from({ length: new Date().getFullYear() - FIRST_YEAR + 1 }, (_, i) => String(new Date().getFullYear() - i));

  const counts = {};
  concerts.forEach((c) => c.artists.forEach((a) => (counts[a] = (counts[a] || 0) + 1)));
  const repeats = Object.entries(counts).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
  const cities = new Set(concerts.map((c) => c.city));
  const countries = new Set(concerts.map((c) => c.country));
  const perCountry = Object.entries(Object.groupBy(concerts, (c) => c.country)).sort((a, b) => b[1].length - a[1].length);

  return (
    <main>
      <header>
        {/* static export: this is the build time, so it updates on every rebuild/deploy */}
        <p className="kicker">Last updated {new Date().toLocaleString("en-GB", { timeZone: "Asia/Kuala_Lumpur", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true })} (MYT)</p>
        <h1>DuoX Concert Log</h1>
        <dl className="stats">
          <div><dt>Shows</dt><dd>{concerts.length}</dd></div>
          <div><dt>Artists</dt><dd>{Object.keys(counts).length}</dd></div>
          <div><dt>Cities</dt><dd>{cities.size}</dd></div>
          <div><dt>Countries</dt><dd>{countries.size}</dd></div>
        </dl>
        <ul className="legend">
          {perCountry.map(([name, list]) => (
            <li key={name} style={{ "--c": country(name).color }}>{name} <b>{list.length}</b></li>
          ))}
        </ul>
      </header>

      {repeats.length > 0 && (
        <section>
          <h2>Seen more than once</h2>
          <ul className="tags">
            {repeats.map(([a, n]) => <li key={a}>{a} <b>×{n}</b></li>)}
          </ul>
        </section>
      )}

      <Years years={years} byYear={byYear} />

      {data.wishlist?.length > 0 && (
        <section>
          <h2>Want to see</h2>
          <ul className="tags dashed">
            {data.wishlist.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </section>
      )}

      {data.inMemory?.length > 0 && (
        <p className="in-memory">💐 In memory of {data.inMemory.join(", ")} 💔 — never got to see you live. 🌸</p>
      )}
    </main>
  );
}
