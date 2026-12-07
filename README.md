# chaseum.github.io

Portfolio as a low-poly desk with a 3DS on it. Click the DS and the camera drops onto it, the screens boot, and the home screen lists my projects. Opening one spins its model on the top screen and pops the lower screen out as a picture-in-picture with the write-up. Pixel font (VT323), matcha palette from my Dark Matcha theme.

- Content lives in `index.html` (`#plain`). The home screen reads it into channels and detail windows. **Y / PLAIN** (or no WebGL, or no JS) shows it as a normal page.
- Keyboard: arrows move, **A** opens, **Esc** goes back (and off the DS), **Q / E** switch tabs, **X** toggles sound, **Y** plain view.
- `src/desk.js` is the desk scene and the 3DS model; `src/home.js` is the home screen UI and the model renderer. It is bundled to `home.js` with `npm run build`. Commit the built file; GitHub Pages serves the repo root.
- Preview locally with `python3 -m http.server` (module scripts don't load over `file://`).
- `assets/audio/` holds four viola pizzicato clips (Philharmonia Orchestra samples) for the optional sound toggle.
