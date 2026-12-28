# chaseum.github.io

Portfolio as the two 3DS screens, in the Dark Matcha palette. The top screen is the whole window: key art of the selected item, HUD in the real corners, and the Manual write-up. The bottom screen floats over it picture-in-picture as the HOME menu: shortcut applets, a row or grid of icons, folders, and a back / Manual / Open bar.

- **Open** launches the project (live demo or repo). **Manual** reads the write-up on the top screen with a table of contents on the bottom. Resume and Skills are apps on HOME. Experience and Projects are folders.
- Content lives in `index.html` (`#plain`). `src/dash.js` reads it into icons, folders and manuals. With no JS the same content shows as a normal page.
- Keys: arrows move, **Enter** open, **M** manual, **Esc / B** back, **V** row/grid view, **H** help, **S** sound.
- `src/models.js` builds each low-poly model and renders its icon (with title) and top-screen art once with three.js. Bundle with `npm run build` (writes `app.js`) and commit the built file; GitHub Pages serves the repo root.
- Preview locally with `python3 -m http.server` (module scripts don't load over `file://`).
- `assets/audio/` holds four viola pizzicato clips (Philharmonia Orchestra samples) used for the browse sound.
