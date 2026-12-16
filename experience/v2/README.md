# MUSKOX — Arctic Cinema V2 (independent static world)

This is an original experimental visual redesign: the old tunnel was rejected by the owner. The first-party scripts build an open Arctic landscape, a procedurally sculpted musk ox with geometry/fur/horns/breath motion, a dimensional extrusion traced from the owner's actual horned-M logo, scroll-driven camera choreography, mechanical system displays and a lightweight moving Canvas2D scene for devices without WebGL2. The current creature is a **stylized sculpture**, not a photorealistic scanned animal. This is a working iteration, not a claim of AAA/game-film realism.

## Reproduce locally

Run `sh setup-vendor.sh` (downloads two unchanged Three.js v0.187.0 distribution files under `vendor/`; MIT license). Serve this folder as a static website, e.g. `python3 -m http.server 8000`. Do **not** open `index.html` as a file URL: ES modules need HTTP. Requires no runtime database, API, user account or build step. `node --check js/*.js` to inspect syntax. All other assets are committed here. Assets refer to relative URLs so hosting in a subfolder works.

## Safety / deploying

Only deploy the contents of this folder into the independent MUSKOX document root and serve from its existing exact-name virtual host. No changes to DNS, firewall, upstream, Nginx host configs, TLS, database, min-app, WeSwapX services, Docker or payment systems. Test the existing miniapp and ledger endpoints before and after deployment. Backup the old MUSKOX index and use atomic directory swap or individually staged copy. Never deploy the repository documentation/private materials to a public web directory.

## Art provenance

`assets/muskox-emblem.webp` — alpha extraction from the owner's 1280×698 metallic horned-M artwork. `assets/muskox-original.webp` — owner's original logo reference. `assets/emblem-contours.json` — algorithmically traced and normalized silhouette from the owner's artwork; extrusion performed by `js/emblem.js`. `assets/arctic-expanse.webp` — original algorithmic landscape painted by procedural code, no web stock. `js/creature.js` — original 3D sculpture assembled using procedural geometry (not a downloaded animal). The website uses native CSS and custom JS; Three.js v0.187.0 is the single external open-source engine. Attribution: Three.js © Three.js authors, MIT. Do not represent the animal or background as a photogrammetry asset.

This directory is a development iteration; measured FPS and wide-device compatibility are not yet independently certified.
