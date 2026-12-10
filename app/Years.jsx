"use client";
import { useState } from "react";
import { country } from "./countries";

const d = (s) => new Date(s + "T00:00:00");
const isSuper = (c) => c.favourite === "super" || c.superFavouritePerformers?.length > 0;
const isFav = (c) => !!c.favourite || c.favouritePerformers?.length > 0 || isSuper(c);

export default function Years({ years, byYear }) {
  const [picked, setPicked] = useState([]); // empty = show all
  const toggle = (y) => setPicked((p) => (p.includes(y) ? p.filter((x) => x !== y) : [...p, y]));
  const [mark, setMark] = useState(null); // null | "fav" | "super"
  const keep = mark === "super" ? isSuper : mark === "fav" ? isFav : () => true;
  const list = (y) => (byYear[y] ?? []).filter(keep);
  // with a favourites filter on, hide years that have no matching tickets
  const shown = (picked.length ? years.filter((y) => picked.includes(y)) : years).filter((y) => !mark || list(y).length);

  return (
    <>
      <nav className="filter" aria-label="Filter concerts">
        <button aria-pressed={!picked.length && !mark} onClick={() => { setPicked([]); setMark(null); }}>All</button>
        {years.map((y) => (
          <button key={y} aria-pressed={picked.includes(y)} onClick={() => toggle(y)}>{y}</button>
        ))}
        <span className="sep" aria-hidden="true" />
        <button className="f-fav" aria-pressed={mark === "fav"} onClick={() => setMark((m) => (m === "fav" ? null : "fav"))}>♥ Favourites</button>
        <button className="f-super" aria-pressed={mark === "super"} onClick={() => setMark((m) => (m === "super" ? null : "super"))}>★ Super</button>
      </nav>

      {mark && !shown.length && <p className="empty">No {mark === "super" ? "super favourites" : "favourites"} here yet.</p>}

      {shown.map((y) => (
        <section key={y}>
          <h2>{y} <span>{list(y).length} {list(y).length === 1 ? "show" : "shows"}</span></h2>
          {!list(y).length && <p className="empty">No tickets this year.</p>}
          {list(y).map((c) => (
            <article className={"ticket" + (c.favourite === "super" ? " super" : c.favourite ? " fav" : "")} key={c.date + c.name} tabIndex={c.poster ? 0 : undefined} style={{ "--c": country(c.country).color }}>
              {c.poster && <img className="poster" src={c.poster} alt={`${c.name} poster`} loading="lazy" />}
              <div className="stub">
                {c.favourite && <span className="fav-icon" aria-hidden="true">{c.favourite === "super" ? "★" : "♥"}</span>}
                <span className="mon">{d(c.date).toLocaleDateString("en-GB", { month: "short" })}</span>
                <span className="day">{d(c.date).getDate()}</span>
                <span className="yr">{y}</span>
                <span className="cc" title={c.country}>{country(c.country).code}</span>
              </div>
              <div className="body">
                {/* the aura shows favourites visually; screen readers get this text instead */}
                {c.favourite && <span className="sr-only">{c.favourite === "super" ? "Super favourite concert" : "Favourite concert"}</span>}
                <h3>{c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name} ↗</a> : c.name}</h3>
                <ul className="artists">{c.artists.map((a) => c.superFavouritePerformers?.includes(a)
                  ? <li key={a} className="super" title="Super favourite performance">★ {a}</li>
                  : c.favouritePerformers?.includes(a)
                  ? <li key={a} className="fav" title="Favourite performance">♥ {a}</li>
                  : <li key={a}>{a}</li>)}</ul>
                <p className="venue">{c.venue} · {c.city}{c.country && c.country !== c.city ? `, ${c.country}` : ""}</p>
                {c.note && <p className="note">“{c.note}”</p>}
              </div>
            </article>
          ))}
        </section>
      ))}
    </>
  );
}
