# chaseum.github.io

Portfolio as a 3DS on a desk. Click the DS and the camera drops into it: the screens power on and show a HOME menu of my projects. Opening one spins its model on the top screen, whites out the screens, and pops the write-up out beside the DS like the 3DS manual. Rounded sans for the 3DS screens, VT323 for everything else, matcha palette from my Dark Matcha theme.

- Content lives in `index.html` (`#plain`). The home screen reads it into channels and detail windows. **Y / PLAIN** (or no WebGL, or no JS) shows it as a normal page.
- Keyboard: arrows move, **A** opens, **Esc** goes back (and off the DS), **Q / E** switch tabs, **X** toggles sound, **Y** plain view.
- `src/desk.js` is the desk scene and the 3DS model; `src/home.js` is the home screen UI and the model renderer. It is bundled to `home.js` with `npm run build`. Commit the built file; GitHub Pages serves the repo root.
- Preview locally with `python3 -m http.server` (module scripts don't load over `file://`).
- `assets/audio/` holds four viola pizzicato clips (Philharmonia Orchestra samples) for the optional sound toggle.
