# chaseum.github.io

Portfolio as a 3DS-style home screen: the top screen shows a rotating low-poly 3D model of the selected project, the bottom screen is a grid of channel icons (each icon is a render of that model). Pixel font (VT323), matcha palette from my Dark Matcha theme.

- Content lives in `index.html` (`#plain`). The home screen reads it into channels and detail windows. **Y / PLAIN** (or no WebGL, or no JS) shows it as a normal page.
- Keyboard: arrows move, **A** opens, **Esc** goes back, **X** toggles sound, **Y** plain view.
- `src/home.js` is bundled to `home.js` with `npm run build`. Commit the built file; GitHub Pages serves the repo root.
- Preview locally with `python3 -m http.server` (module scripts don't load over `file://`).
- `assets/audio/` holds four viola pizzicato clips (Philharmonia Orchestra samples) for the optional sound toggle.
