# bikepacking

A map of my bikepacking trips, with each day's route, elevation and photos. It
is a static SvelteKit site, deployed to GitHub Pages on every push to `main`.

```sh
pnpm install
pnpm dev
```

It needs `IMMICH_URL` and `IMMICH_API_KEY` in `.env`. The photo list is read
from Immich when the site is built, so run the deploy workflow by hand after
adding photos.

After changing a route or renaming a trip, run `pnpm og` and commit the images
it writes to `static/`.
