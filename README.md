# Gemblong Kalcer V16 — Cocoa Blend Glass

V16 is an update to the existing Gemblong Kalcer V15 website. It preserves the existing project structure, assets, product catalogue, cart, box builder, checkout, AI/FAQ integration, Works gallery, and MapLibre map experience.

## V16 updates

- Removed the `THE SIGNATURE` badge from the first hero screen.
- Blended the warm cocoa, mocha, champagne, amber, and ivory background gradients across the hero and key page sections.
- Refined the floating K launcher into a restrained optical-glass monogram.
- Repositioned the launcher actions: **Kalcer AI appears above the K button**, while Email, Instagram, TikTok, and WhatsApp appear in one horizontal glass row beside it.
- Kept the social destinations and existing AI/chat behavior intact.
- Added responsive sizing for narrow mobile screens and reduced-motion support.

## Run locally

From this directory, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

The page uses local assets from `img/`, and the chat endpoint remains in `api/chat.js`. External map and font resources require an internet connection.
