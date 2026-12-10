# DuoX Concert Log

A static Next.js site that lists the concerts I've been to, from 2022 onward.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
```

Docker (serves the static build with nginx on port 80):

```bash
docker build -t concert-log .
docker run -p 8080:80 concert-log
```

## Adding a concert

Add an entry to `data/concerts.json`, and put the poster in `public/posters/`.

```json
{
  "date": "2026-07-24",
  "name": "Concert name",
  "artists": ["Artist A", "Artist B"],
  "venue": "Venue",
  "city": "Kuala Lumpur",
  "country": "Malaysia",
  "url": "https://link-to-event",
  "poster": "/posters/file.jpg",
  "favourite": true,
  "favouritePerformers": ["Artist A"],
  "superFavouritePerformers": ["Artist B"],
  "note": "Optional short note"
}
```

- `url`, `poster`, `note` and the favourite fields are optional.
- `favourite` is `true` (pink) or `"super"` (gold).
- Artist names must match exactly across concerts to count in "Seen more than once".
- New country? Add its code and colour in `app/countries.js`.

`wishlist` and `inMemory` at the bottom of `data/concerts.json` are lists of artist names.
