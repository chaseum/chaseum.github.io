# chaseum.github.io

Portfolio as a 3DS HOME-style dashboard: categories down the left, a row of icon cards along the bottom, and a readable detail sheet for each. Matcha palette from my Dark Matcha theme, rounded sans type, low-poly icons.

- Content lives in `index.html` (`#plain`). `src/dash.js` reads it into categories, cards and detail sheets. With no JS the same content shows as a normal page.
- Keyboard: arrows browse, **Enter** selects, **Esc** goes back, **H** opens help, **M** mutes.
- `src/models.js` builds each low-poly model and renders its icon once with three.js. Bundle with `npm run build` (writes `app.js`). Commit the built file; GitHub Pages serves the repo root.
- Preview locally with `python3 -m http.server` (module scripts don't load over `file://`).
- `assets/audio/` holds four viola pizzicato clips (Philharmonia Orchestra samples) used for the browse sound.
