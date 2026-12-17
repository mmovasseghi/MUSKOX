# MUSKOX

BUILD · CREATE · GROW

Independent cinematic personal website for Mohammad Sina Movasseghi Nezhad. The public site is [MUSKOX](https://muskox.weswapx.com/). It uses the static export of the Next.js application. The legacy HTML and V2 remain in Git as historical references.

## Arctic V4 on this branch

Use Node 24 and run `npm ci`, then `npm run dev`. Open the local URL printed by Next.js. For a production check use `npm run check`, `npm run build` and `npm start`. The App Router entry is [app/page.tsx](app/page.tsx). The legacy HTML and V2 are retained as references. Opening index.html will not run V4.

Scroll in either direction. One GSAP playhead coordinates six camera moves, WebGL2 ice, mist, two intertwined staircases with 144 steps, an exchange gyroscope with six extruded WeSwap letters, a turning book with two course medallions and the original painted M in relief. The opening uses a photographic plate. In the second chapter (`#instinct`), the musk ox is a procedural 3D head. An icy halo frames fluted horns and a layered metal mane. A pulse travels along each horn every four beats. The head bows, exhales, blinks and turns with the pointer. The mane separates into individual pieces as the camera passes. The background is generated with CSS and WebGL. Reduced motion and missing WebGL use a still Canvas2D projection of the same model. Run `node --test components/ox.test.mjs` on Node 24 to validate the geometry. See [V3 artwork](docs/continuity/V3-ART.md) and [V4 artwork](docs/continuity/V4-ART.md).

[Beyond the Frozen Veil](https://opengameart.org/content/beyond-the-frozen-veil) by Synth-thetic (CC0) streams from /veil.mp3. Web Audio shapes the music across seven chapters. Playback starts where browser policy permits, otherwise interact with the page. The header includes a sound toggle. Persian headings use [Lalezar](https://github.com/BornaIz/Lalezar) with Vazirmatn for reading.

Set `NEXT_PUBLIC_SINA_EMAIL` and `NEXT_PUBLIC_SINA_PHONE` (Iranian local format) in .env.local or the target build environment to include the owner-approved contact links. These values become public in the built site. Keep the file and generated bundles out of Git. The GitHub link also works without these variables.

For a static build in PowerShell, run `$env:MUSKOX_STATIC="1"; npm run build`. Publish only the contents of `out/` at the root of a dedicated site. Include `_next/` and serve MP3 with byte ranges. Clear the variable and rebuild to return to the Next.js server.

Run `python deploy/package.py` locally after export to create a private ZIP with font licenses and precompressed text assets. The [Nginx example](deploy/nginx.conf.example) assumes gzip_static support and a unique release directory. Vercel previews remain separate.

The opening screen waits for responsive images, both languages’ fonts and scene preparation, with a 12-second escape after hydration if a resource stalls. Touch navigation follows a single drag and snaps one chapter on release. Oversized content and reduced motion use native scrolling.

## Ask MUSKOX

The guide runs entirely in the browser after the page loads. There is no model API, API key, server function or paid fallback. The first question fits a small TF-IDF nearest-neighbour classifier on 293 curated examples in [lib/topics.ts](lib/topics.ts). It selects a reviewed English or Persian reply from 16 topics. Low-confidence matches get an explicit unknown answer. The guide does not generate text, learn from visitors or store their questions on a server. Only the 20 most recent turns are kept in component memory until close. Ordinary site hosting and asset traffic are separate.

To add knowledge, edit the examples and answers using approved public material, then run `node --test lib/guide.test.mjs components/ox.test.mjs`. To verify the runtime, load the production build, switch the browser offline and try both languages. Inspect the network panel for any chat requests. The old guide endpoint should return 404.

## Deployment boundary
Deploy only this repository's static files in a dedicated document root and exact-name virtual host. Do not modify exchange application code, data, services, existing virtual hosts or certificates. Validate the shared web server configuration and existing health endpoints before and after a graceful reload. No builds, persistent workers or databases on the exchange host. Do not expose Git metadata, credentials or private infrastructure information.

## Roadmap
Fully rigged 3D musk ox, real-device performance measurement and owner review of the new motion. Credential images are user-supplied; independent verification is pending.

## Project continuity
For a new development conversation, start with [AGENTS.md](AGENTS.md) and [project recovery guide](docs/continuity/START-HERE.md). The public repository contains sanitized project decisions and state, not private conversation exports or credentials.
