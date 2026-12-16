# MUSKOX

BUILD · CREATE · GROW

Independent cinematic personal website for Mohammad Sina Movasseghi Nezhad. **Current live website:** cinematic open-Arctic V2 published at https://muskox.movasseghistore.com/ . Its tracked source is [experience/v2](experience/v2/) (HTML/CSS/custom Three.js 3D world, sculpted musk ox, original logo extrusion, scroll choreography and moving 2D fallback). This remains an artistic iteration, not owner-approved final photorealism. The repository's root index.html is the LEGACY prototype: do not redeploy that file over V2.

## Arctic V3 on this branch

Use Node 24 and run `npm ci`, then `npm run dev`. Open the local URL printed by Next.js. For a production check use `npm run check`, `npm run build` and `npm start`. The App Router entry is [app/page.tsx](app/page.tsx). The legacy HTML and V2 are retained as references. Opening index.html will not run V3.

The portrait and valley are original generated plates. WebGL2 renders the moving point sculptures and the owner's extruded mark. The reduced-motion and non-WebGL layout retains the story, credentials and navigation. No sound plays until the visitor turns it on. Artwork prompts are in [V3-ART.md](docs/continuity/V3-ART.md).

Deploy V3 as a separate Next.js project on Vercel. It requires the original `experience/v2/assets/emblem-contours.json` at build time. The optional bilingual guide accepts a single question at `POST /api/guide`. It uses the public story locally unless `MUSKOX_MODEL` and Vercel OIDC or a server-only `AI_GATEWAY_API_KEY` are available. Never put secrets in client variables. Check provider terms, pricing, rate limits and access controls before opening the model endpoint to public traffic. The shared static server is for V2 only.

## Deployment boundary
Deploy only this repository's static files in a dedicated document root and exact-name virtual host. Do not modify exchange application code, data, services, existing virtual hosts or certificates. Validate the shared web server configuration and existing health endpoints before and after a graceful reload. No builds, persistent workers or databases on the exchange host. Do not expose Git metadata, credentials or private infrastructure information.

## Roadmap
Dedicated 3D musk ox and horned-M model, cinematic camera choreography, responsive interaction, accessibility and measured performance. Credential images are user-supplied; independent verification is pending.

## Project continuity
For a new development conversation, start with [AGENTS.md](AGENTS.md) and [project recovery guide](docs/continuity/START-HERE.md). The public repository contains sanitized project decisions and state, not private conversation exports or credentials.
