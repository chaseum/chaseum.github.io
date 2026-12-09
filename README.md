# chaseum.github.io

Portfolio laid out as the two 3DS screens: the top screen shows the selected project (status bar, big icon, name label), the bottom screen is the HOME menu (category applets, icon grid, cursor, Open bar). Details open in a side panel. Colors come from my Dark Matcha VS Code theme.

- Content lives in `index.html` (`#plain`). `src/dash.js` reads it into categories, cards and detail sheets. With no JS the same content shows as a normal page.
- Keyboard: arrows browse, **Enter** opens, **Q / E** switch category, **Esc** goes back, **H** opens help, **M** mutes.
- `src/models.js` builds each low-poly model and renders its icon once with three.js. Bundle with `npm run build` (writes `app.js`). Commit the built file; GitHub Pages serves the repo root.
- Preview locally with `python3 -m http.server` (module scripts don't load over `file://`).
- `assets/audio/` holds four viola pizzicato clips (Philharmonia Orchestra samples) used for the browse sound.
