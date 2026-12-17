# MUSKOX

BUILD · CREATE · GROW

Independent cinematic personal website for Mohammad Sina Movasseghi Nezhad. **Current live website:** cinematic open-Arctic V2 published at https://muskox.movasseghistore.com/ . Its tracked source is [experience/v2](experience/v2/) (HTML/CSS/custom Three.js 3D world, sculpted musk ox, original logo extrusion, scroll choreography and moving 2D fallback). This remains an artistic iteration, not owner-approved final photorealism. The repository's root index.html is the LEGACY prototype: do not redeploy that file over V2.

## Arctic V4 on this branch

Use Node 24 and run `npm ci`, then `npm run dev`. Open the local URL printed by Next.js. For a production check use `npm run check`, `npm run build` and `npm start`. The App Router entry is [app/page.tsx](app/page.tsx). The legacy HTML and V2 are retained as references. Opening index.html will not run V4.

Scroll in either direction. One GSAP playhead coordinates six camera moves, WebGL2 ice, mist, two intertwined staircases with 144 steps, an exchange gyroscope with six extruded WeSwap letters, a turning book with two course medallions and the original painted M in relief. The opening uses a photographic plate. In the second chapter (`#instinct`), the musk ox is a procedural 3D head. It assembles from particles, breathes, blinks and follows the pointer. The background is generated with CSS and WebGL. Reduced motion and missing WebGL use a still Canvas2D projection of the same model. Run `node --test components/ox.test.mjs` on Node 24 to validate the geometry. See [V3 artwork](docs/continuity/V3-ART.md) and [V4 artwork](docs/continuity/V4-ART.md).

The seven-part Web Audio score starts by default where browser playback policy allows it. Otherwise, tap the play control or interact with the page to start it. The sound toggle remains available in the header.

Deploy the Next.js app as a separate preview on Vercel. The optional bilingual guide accepts a single question at `POST /api/guide`. It uses the public story locally unless `MUSKOX_MODEL` and Vercel OIDC or a server-only `AI_GATEWAY_API_KEY` are available. Never put secrets in client variables. Check provider terms, pricing, rate limits and access controls before opening the model endpoint to public traffic. The shared static server is for V2 only.

## Deployment boundary
Deploy only this repository's static files in a dedicated document root and exact-name virtual host. Do not modify exchange application code, data, services, existing virtual hosts or certificates. Validate the shared web server configuration and existing health endpoints before and after a graceful reload. No builds, persistent workers or databases on the exchange host. Do not expose Git metadata, credentials or private infrastructure information.

## Roadmap
Fully rigged 3D musk ox, real-device performance measurement and owner review of the new motion. Credential images are user-supplied; independent verification is pending.

## Project continuity
For a new development conversation, start with [AGENTS.md](AGENTS.md) and [project recovery guide](docs/continuity/START-HERE.md). The public repository contains sanitized project decisions and state, not private conversation exports or credentials.
