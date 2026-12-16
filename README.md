# MUSKOX

BUILD · CREATE · GROW

Independent cinematic personal website for Mohammad Sina Movasseghi Nezhad. **Current live website:** cinematic open-Arctic V2 published at https://muskox.movasseghistore.com/ . Its tracked source is [experience/v2](experience/v2/) (HTML/CSS/custom Three.js 3D world, sculpted musk ox, original logo extrusion, scroll choreography and moving 2D fallback). This remains an artistic iteration, not owner-approved final photorealism. The repository's root index.html is the LEGACY prototype: do not redeploy that file over V2.

## Run
Open `index.html` in a modern browser, or serve it with a static HTTP server. No dependencies or build process required. WebGL is used when supported, with a Canvas fallback and reduced-motion handling.

## Deployment boundary
Deploy only this repository's static files in a dedicated document root and exact-name virtual host. Do not modify exchange application code, data, services, existing virtual hosts or certificates. Validate the shared web server configuration and existing health endpoints before and after a graceful reload. No builds, persistent workers or databases on the exchange host. Do not expose Git metadata, credentials or private infrastructure information.

## Roadmap
Dedicated 3D musk ox and horned-M model, cinematic camera choreography, responsive interaction, accessibility and measured performance. Credential images are user-supplied; independent verification is pending.

## Project continuity
For a new development conversation, start with [AGENTS.md](AGENTS.md) and [project recovery guide](docs/continuity/START-HERE.md). The public repository contains sanitized project decisions and state, not private conversation exports or credentials.
