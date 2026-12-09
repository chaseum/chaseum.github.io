# chaseum.github.io

Portfolio laid out like the 3DS HOME menu with a Wii-style bar: status row, category applets, a grid of low-poly icons with a cyan cursor, and a readable detail sheet for each project. Matcha accents from my Dark Matcha theme, rounded sans type.

- Content lives in `index.html` (`#plain`). `src/dash.js` reads it into categories, cards and detail sheets. With no JS the same content shows as a normal page.
- Keyboard: arrows browse, **Enter** opens, **Q / E** switch category, **Esc** goes back, **H** opens help, **M** mutes.
- `src/models.js` builds each low-poly model and renders its icon once with three.js. Bundle with `npm run build` (writes `app.js`). Commit the built file; GitHub Pages serves the repo root.
- Preview locally with `python3 -m http.server` (module scripts don't load over `file://`).
- `assets/audio/` holds four viola pizzicato clips (Philharmonia Orchestra samples) used for the browse sound.
