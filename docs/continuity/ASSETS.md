# Asset inventory
Initial inventory 2026-12-16; do not mistake a filename reference for a stored original.
## Committed
- [index.html](../../index.html): self-contained prototype including embedded brand/credential visuals. Original prototype SHA-256 and status in STATE.md. No separate original asset files guaranteed in this repo.
- [README.md](../../README.md), [deploy/nginx.conf.example](../../deploy/nginx.conf.example).
## Original materials located in current conversation / local working files
These are intended for a private owner archive, not public publication. Exact originals should be retained with SHA-256; use the owner backup or upload to a dedicated PRIVATE repo with authorized access.
- Original logo/reference images (multiple image.webp uploads, some duplicate names). Preserve original geometry. Context reference files: 158d53a6-b76c-53d0-a340-222bd443d257.webp, fd17bc74-5a27-58ea-8089-3f9319967fbb.webp, 0275ab20-c6f5-5c04-9d2e-4935e2e4a036.webp.
- resume-file-cvresume-ir-1726951682-310.pdf (private).
- Claude Academy Certificate of Completion (1).webp and OpenAI Academy AI Foundations Certificate.webp (private originals, independent verification pending).
- Generated master vision: muskox_an_icy_digital_odyssey.png / a_cinematic_highly_detailed_futuristic_concept_bo_1.png.
- Generated roadmap: muskox_website_storyboard_roadmap.png / a_cinematic_ultra_detailed_polished_infographic_2.png.
- MUSKOX-motion-concept.html (earlier concept), MUSKOX-interactive-prototype.html, muskox-work/index.html and desktop.png (test output).
- DNS screenshots (private, do not publish). Some same-name uploads may require explicit file recovery; do not claim every original is available until verified.
- Web reference URLs are listed in PROJECT-BRIEF.md. Third-party images and videos displayed in chat were references; no claim of redistribution rights or downloaded originals.
## Future assets
Log filename, purpose, provenance, date, exact durable path/URL, hash where possible, licensing, privacy classification and whether generated or original. Never publish private attachments in this public repository or serve archive files under public web root.

## Verified private recovery pack
2026-12-16: MUSKOX-private-recovery-2026-12-16.zip created (13,868,372 bytes; 18 source files plus MANIFEST.json and START-HERE.txt; ZIP integrity checked), including original logo references, resume, credentials, both generated concept boards, DNS screenshots, earlier motion concept, prototype and test screenshot. SHA-256 per file in manifest. Uploaded successfully to the owner's ChatGPT Library under the same filename; not committed to public GitHub. In a new chat search Library by this exact filename or ask owner to attach their downloaded copy. Some generated files are duplicate representations, not 18 distinct designs. This is not a complete conversation export.

## V2 original assets committed and running — 2026-12-16
Source directory: https://github.com/mmovasseghi/MUSKOX/tree/main/experience/v2 ; deployed in isolated static MUSKOX site. All first-party files authored for this project; do not confuse source geometry with downloaded stock models. External Three.js runtime is MIT (download script, pinned r187).
- `experience/v2/assets/muskox-original.webp`: owner-supplied original horned-M artwork reference; SHA-256 `c5e0fed7fbcd4416b3b65e4da8f2f8d8394f5e738a9a3af8ff8bb8c0a96bef5b`; public brand art.
- `experience/v2/assets/muskox-emblem.webp`: faithful transparent alpha isolation of owner art; SHA-256 `93f88df417c4e55f43977e002fa98e625d5f576742b15bf565fd7dcd42eaaa43`; public brand art.
- `experience/v2/assets/emblem-contours.json`: contours digitized from the same art for three-dimensional extrusions; SHA-256 `8ac0801810077cf1f717e15350d38a7d62c5676c5ffbc7969821f2385ccde060`.
- `experience/v2/assets/arctic-expanse.webp`: original computational Arctic matte painting, no external stock photography; SHA-256 `77f225523f286d6b6557a1f96790e83c8cbdf3be847132a93726f99bc6828908`.
- `experience/v2/js/creature.js`: authored 3D stylized musk ox geometry/horns/fur/breath; SHA-256 `e392be864fcc48315c43924cbb72bedeca66a701c85682f71608af6d072bf93d`.
- `experience/v2/js/emblem.js`: authored extruded original crest; SHA-256 `8717f359e7ee89c30095f1e9473800dbf709bed4a9909d2554e36cba89e0d31d`.
- `experience/v2/js/world.js`: authored cinematic environment/story engine; SHA-256 `8e273c0d41ba018c07bfc1565669a679222747ad3a387bf45cf818d1d99b8f6b`.
- `experience/v2/js/fallback2d.js`: custom animated fallback; SHA-256 `03f8cf5cdd0bb1d734436838182b36fbf851ecf6338068aa70fe3823a159830e`.
- Runtime `vendor/three.module.js` SHA-256 `104f56145899722094556490d787aae0617cc2fc3382f31df02d724ea1aee341`; `vendor/three.core.js` SHA-256 `613e370f76638fdef83926642bf256dc9615684922de1ce1f63a8583e5d78578`. Not committed; regenerate from pinned upstream with `setup-vendor.sh`.
- Live HTML SHA-256 `e1d2568700cdac4edb874c8da67f5a4f83b18f906841005f63f97683928e7dd6`.
All SHA-256 values checked on local build or server before/after transfer. No certificates, keys, financial data or private recovery archive included.

## Arctic V3 — 2026-12-16

The new source is on branch [redesign/arctic-v3](https://github.com/mmovasseghi/MUSKOX/tree/redesign/arctic-v3). All V3 app code, bilingual text, shaders, synthesized sound and configuration were authored for this project. The two first-party ImageGen scenes are `public/muskox.webp` and `public/glacier.webp`. See [the prompts](V3-ART.md). The owner artwork in `public/mark.webp` is a byte-identical copy of the V2 transparent emblem. The 3D mesh uses the existing V2 contour file. The supplied résumé, transcript and certificate originals are excluded. The public issuer URLs were already present in V2. Fontsource serves Anton, Manrope and Vazirmatn locally under OFL. Third-party runtime versions and integrity hashes are locked by npm.

SHA-256 of Git blobs used in the V3 release and its documentation, excluding the continuously appended logs.

```text
b29a889a9ae86c5ef03d19dd65d83a1acc798ba25326edda4d224b42bc98f57e  .env.example
e16f2e04b2e47f89bd116bfac6f66ee41d1e9e7dfe596afd616ab9b23f73751a  .gitignore
e5796895f65530975c0dc14fb08cc0538de6cb29310a3470edf2aec6ea4b7971  .vercelignore
eaaeb3cbeeb4b3814cf15cb3fd3d0fc4e8cc2011ed2d706cb034811a11dd0a11  README.md
d4901c1b9386c05221f6754a407f64f9ec2c1874aff7d915c666a7f8d89967c1  app/api/guide/route.ts
b61594f1cccf027808c8888eba8fc6657e4974ff2ca52dccab5c23a9c0b122c0  app/globals.css
c723db003b5f605bab7542b1b2b3c6150d5debb33f1c6ef48060818702fcda0b  app/layout.tsx
ac69cfb6cdfe93c76abbf8fae0ecc3c8ba55de96f03a1ae6389a41899fccf806  app/page.tsx
42661d01a339603f3e954f0824bcb94930ff040cbdfcf68d275326228719d92a  components/Guide.tsx
4742f73502f3f58041c665ffb8820a42d8aabe6a7b5a48392118b49177ca2ff6  components/Sound.tsx
3456f156e7e9743b1cad243e2748bc7eee48bb0f2e3837cd70c5954f7abe883c  components/World.tsx
9c0eeacc05c7f85369d6ef723b88cd8afd84713252d943f76799ea3845983dbd  components/sculpture.ts
9e1bd129d038884c462bdab18d101a1dbfcb006cacede9997f1d308501cb026c  docs/continuity/PROJECT-BRIEF.md
3a38edfe6c6020c88ca67deae39bee9da64ef7de0e4805a8fd33b2483ebac80b  docs/continuity/START-HERE.md
9e26c111b975bec89ebb77033dd7fe0afeec66fe0f4b49e6fedee20e21f6627b  docs/continuity/V3-ART.md
e3c2e81b6631e3119968bff240d2009c85f283591e24cd783c9670eafe123c59  lib/story.ts
851be9600ad644a3ebd97fcfed69306f04d639ad4a78e7219485dcb60ca8107f  next.config.ts
0e6ba34aacdbbebff8de7be75f6956aeae3a185f7361b9ed3095b86c28ce2c5c  package-lock.json
ee998177f5c2c8f179dde00e87550d3f4eb2731c9d8ad210073fb31a9ee93cdc  package.json
095b361ca08478f135589368b57855dfacf49d4a6edfeff94c65f2d10e4f0808  public/glacier.webp
93f88df417c4e55f43977e002fa98e625d5f576742b15bf565fd7dcd42eaaa43  public/mark.webp
ca22952848ebf2e519768a9bc3b2cccba41339c02732aa228d78667a5991ab9d  public/muskox.webp
17681ff85cf0fcf2b55079300650ea4b0ec4fef59dfc2ec1b962b5d8ebed77fb  tsconfig.json
bb37234782d242bfaf92f4ef597d6352e5ae325e7fc5bc9580703bf4085c6596  vercel.json
```
