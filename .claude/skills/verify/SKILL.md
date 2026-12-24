---
name: verify
description: Run the local Portfolio smoke check and report what appeared.
---

# Verify Portfolio

1. From the root of a fresh checkout, run `npm ci --no-audit --no-fund` and `npm run build`. Check `git diff --stat -- app.js` because the build writes the tracked bundle.
2. Run `python -m http.server 4173 --bind 127.0.0.1`. Open `http://127.0.0.1:4173/` with Playwright CLI at 1280 × 800 and 375 × 812.
3. At each size, press H and look for Settings and help. Press Escape twice, then ArrowRight. Check that HOME still responds and the selected title changes. Check for horizontal overflow and console errors.
4. Report the titles, any overflow, errors and bundle diff. Close the session and stop the server. Leave external links unopened.
