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

## V4 motion preview · 2026-12-17 Tehran

Code and artwork for f834929 and accompanying continuity files, SHA-256 of Git blobs. The new scenes and shaders were authored for MUSKOX. [Generation prompts and capture provenance](V4-ART.md) cover the three ImageGen plates and three static browser renders. Unchanged V3 plates and original logo retain their hashes above.

```text
0703e685c051f3f5b239c0e9b4bbcbbd8d4be159a818611622a82c42e117a22e  README.md
59c426a06d23af534afca596d1c59a2de558393fbcaff30fdf152d35a5b32714  app/globals.css
638ab145d52fce975b7b063950229f006fbdb01488bb328e826fcf5b6093314a  app/page.tsx
d8e16c99bf3975d4bc1291e769a18060b7f825b5946951fd26ff30e362428e79  components/Artifacts.tsx
736a204b96de3d9414a9525cb3f6b768c120d1bfa4d1d19dc6e41c63d7be39e5  components/Drift.tsx
45965d1fe339d50ceb9efe852001852d19466a6f9ce27ffc6666ce651897b58d  components/Sound.tsx
febf48d2d94b8ff82c161db24bb5d2c09779f728fd94afc70a9a436399e4f2e7  components/Weather.tsx
fcce9521ecaf04f596d18b03ea0b7298d4d302fc7d714b47529b9ef11b22bbf4  components/World.tsx
e5d865a391a0bec34ed833cab26b8ec0a33db61a9529adee5c80bf0eb6417a36  components/directScroll.ts
7cb55a90d95c3e8bbe73cb498982a715f803389b0b140980c97b542a79919644  components/sculpture.ts
72a19b5d61f0117ba56d948017ea517de7b4d7581db5d18e468dd99883af4ed5  docs/continuity/HISTORY.md
09783c62fa735ea80e22b5d6a7b87fc405e1002860532be969583ace6123592c  docs/continuity/PROJECT-BRIEF.md
2374d71fa80ac3fa34ecab1a6ba7a72ee2895dc9b94046929c9f38f9fa245ba3  docs/continuity/START-HERE.md
b238b95a3c218c5fce3086d1a0a68821f962aa20de87522e6f7c7ed4667f3a48  docs/continuity/STATE.md
954a46d505ecbcdc782723e9ba6a3d6565b243be97b4ea627faf225c584e27a4  docs/continuity/V4-ART.md
53a2bd9ec1fb19ffcaad40ad42500df1b4110c526efe3a33bcac3e621a6ececd  public/ascent.webp
78beff6f5afee811cd45a042e03b6579b87a34332aa9131532f9478007b9fa27  public/aurora.webp
ca87c3416fffb14d43c4382813e7aeeba0a68a9ec02b1aade44eb513d579a99a  public/exchange.webp
bae6e1548bfd99109ec08e9c5d7136a58775a475cf0e1bc820ef9fc5fbcf1097  public/stones.webp
d915b9059c44eb55a60f481ae8aa1cd26dfce13b9155f022cf44dff331f77758  public/summit.webp
a907ca2399f2458c817579a8cccdb90cb8b9be7506ed176b00f06e477ce6116c  public/vault.webp
```

## Instinct revision · 2026-12-17

Original parametric mesh, fur and shaders authored for this site. No new external textures or models. Desktop generates 62,342 points and 158,628 line segments, with 35,870 points and 90,820 segments on mobile. QuietOx projects the same geometry onto Canvas2D. SHA-256 of Git blobs from ad970fc and its continuity update follows.

```text
0a4ca3284b30ce89298abe1706081be3b402f209f51d593ae3711b85ef259c3d  README.md
574d9e81c8315c593b1031c51e473e3c353248869d010c04775a79c6be617c84  app/globals.css
8b9699cdf6c87de379e5878280f99b167e69f8cdb2790ed44592762a984f7571  app/page.tsx
8a23bcc072404459e0c03cffd3c536b29f240c99358bfb612763d97c625cbfb2  components/Instinct.tsx
0711aa8c40c32da5bcbdb7b89f4a6c92f31dc8840d6d573237c24a150f7103ad  components/QuietOx.tsx
6f6bfc1c2f209e60f86b67bfa54ca4c67e7f79ea43ec700cc2c555f44ae78859  components/Weather.tsx
1e38e8d051917ab940e48c27ecfbbd3e861f6ac1108cbe5b6a647956de27856e  components/World.tsx
387704612e398be54039464f0d2c8cb63a6612b8787768f5b212082c0160335c  components/ox.test.mjs
29a01f56fdc27963a8be6bd10d39a4882e84bc4f5dfafad1afc4432f8420e9e9  components/ox.ts
ad5d25dffd5a438f13b712ab5cfdfcfef5072d7c7010ccd9d8691f5c4d539eda  docs/continuity/HISTORY.md
7342983abf4ba225f8d67642ba032f5bfc8715882a154f2b20b2cf440ac8da91  docs/continuity/PROJECT-BRIEF.md
7cce40701aeca6062091c302010a8f5b6769d0bad8f2b1e85139b764fd9891bc  docs/continuity/STATE.md
```

## Mobile cinematics and score · 2026-12-17

The owner supplied a transparent 1024×341 WeSwap wordmark, SHA-256 f89cf04dd9e97eaa57dd7f5d4a3d5750bac493b87fd90e68caa72e5d7df85e1c. Its alpha boundary was traced at 128, smoothed and sampled into components/weswap.json. Wordmark.tsx extrudes the six outlines and inner counter and shades the moving letters. Original PNG omitted. New TypeScript and shaders are authored for this site. The seven original motifs, oscillators, stereo impulse and noise are synthesized in score.ts without recorded music. Course tokens are custom typographic artwork.

The 670×720 WebP fallbacks for the ascent, exchange and library use Chrome WebGL renders from the new scenes, clipped at x 568 and y 20 in a 1280×760 viewport and encoded at quality 84. These static captures preceded final touch framing and exchange flare tuning. The old stones and summit files remain archived in Git and were omitted from this preview. SHA-256 of Git blobs from 243c5e2 and its continuity update follows.

```text
b34132e9a0ce92675167733d1a4f1f89839d5de6f3a3018b9c31df6774fbb41b  README.md
04f603452b446c7aadb7e056f64c9cf5eca9ab4488ddc17ce4e09da0de2769c7  app/globals.css
cd3fc6dcd221ab906a07e723672956d6e63fb4fd95679455e7b0b00d4dce462f  app/page.tsx
a00b682fd14dcb3ef64353dd7a9e143063ed99089aaaf2adb163148188f07688  components/Artifacts.tsx
565e314dd150da24969cba5e2f1f62285065a2905d0b83fa79a9ebf0ca285e58  components/Ascent.tsx
fc5b07d3073f2a2c15683eeb48657a60ee4eea315156cf72813d00482fb5b458  components/Flare.tsx
2ea39846ccf1b817568f650b99e31df4d3882e7aca9ca3d67cc3a7b384e4ebf9  components/Sound.tsx
33a004e7e60576ac5d5faac251f11c4f6ff18255c10e51ff83b024ac99124f74  components/Starlight.tsx
52b2e3b15425d0adbd133116ca279e9e8f5f65c8128f7fb862ca4d7a76f89d29  components/Vault.tsx
47984a37b7b012ddc5ee2badd8030d8e6e6268b607c3aa2cdc963cb075993b38  components/Wordmark.tsx
cf4c2e59c2306aabbe08c0562f45f07856bc27fa2b15564fc3046a62d62395e3  components/World.tsx
a3abf0fdfa3c9d028be89869aebd7bf6b9a744aa8d184567855ef4ab0d676f1b  components/directScroll.ts
179b44f4f446a3afbc5812ba4c939f3191e924ce2350b5baf103774009451e8e  components/score.ts
aa82334d5f90148a778e8477d8200d968adc577ef9161b20708514dade3e12f1  components/sculpture.ts
426dc2ef1da0aa7fe11ef838f373c88577b9d51a0e185505d3edbbb6d54c6e8e  components/weswap.json
5ffd6ccf1415890e01a649ffec801a50c3a3e20a86b21619da51fdde9a4c5f9c  docs/continuity/HISTORY.md
7c1844e64b58320bfd95656150f350ed04c4cc549df5e3264cabfe4decf1ec47  docs/continuity/PROJECT-BRIEF.md
1171663b0df94ac1a508f35ff78e1a45c0f5309414778feb6f271f429b3bef8e  docs/continuity/STATE.md
484980bab3c4e8b0f49113a3c8f0228c677f496c915c0e5a1574a70ef7a76aa3  docs/continuity/sessions/2026-12-17-020.md
9875312bb6a507ac8b006f472a2d9b9be32bf40b23aafff99c3cee6c17cc3135  public/ascent.webp
e2a202e8abdd9b453ce6befb3d54fa96a3100fafdd7aa59a7af777a23078a40f  public/exchange.webp
91b72eede013bbcdf5f90e5b0acd1a111fd389506247a72b74648a0b83e5097d  public/library.webp
```

## On-device guide · 2026-12-17

New classifier, bilingual questions, reviewed responses and tests authored for MUSKOX from the public chapters, public implementation and project brief. No third-party weights, generated images or personal archives. Owner supplied a reference screenshot of the former guide. Screenshot and QA captures are not redistributed. Updated React dialog, navigation, styles, README, npm manifests, Vercel config and continuity. Removed `.env.example` and `app/api/guide/route.ts`. SHA-256 below for changed and added Git blobs excluding this index.

```text
21b8e2f4cdc0fc19f4b923461f17aa8d087245b22c1a14c421da9584d9207417  README.md
365fe4ef353416c6b94f3c6349cbd5ad4caf5878474810c50bfabdfd9e28b4b1  app/globals.css
4492d68834ee3a2bd85650af2d6a9dfd5155c3351319c0caf0e6986f24c9bf51  app/page.tsx
b67d7d47151964cf4ecbf497b1641e2cf7df48cba9e8bfa6abf1e2088f6d9ad1  components/Guide.tsx
028aef4a9b2157faf0b42343d7e79fb80982b38cecbe391285ba5928af7fe7cc  docs/continuity/HISTORY.md
24a03afb8a203e8ab6e954c2e12932e76687be8ebbd08b197b783095b53b74f0  docs/continuity/PROJECT-BRIEF.md
0e644519cee4983585fe8453a84f351fb0d983a19c345efe3b3816600923fa36  docs/continuity/STATE.md
3dc708424964d40510fcee16ab62f7162280604a9a3b2609c4c21adbc2c45020  docs/continuity/sessions/2026-12-17-021.md
66633291d66c50e95d17c0cc161840b6a9888c0ed3feac45d0388539da45b653  lib/guide.test.mjs
c6e65aa11f7558ee493d10e76d677de889ab2e937a7c22721a23d0343907a90f  lib/guide.ts
6da9ea9a363b4b9c4c384f6ab748ded8a2ec34b1ca06254f363c7ed40d08663e  lib/topics.ts
45e0936a03c50e8784f172094ebe67298877d9080014b34e2a0ac3d370fad28e  package-lock.json
21de9b5f4672dfff9ab81b6491b5eaae456ee7b350c554f8322ef97e58c0a183  package.json
fe7fde504b1373d2511944d4c9e658a9538fd5cbe1d8d3b8d5ac9437a607834e  vercel.json
```

## Instinct eclipse · 2026-12-17

New shader module and geometry written for this site with Three.js and GLSL. The horns, metal surface, layered mane, stars, eyes and eclipse are generated procedurally. The still image is rendered at runtime from the same mesh in Canvas2D. Owner feedback screenshot used for critique only. Local browser captures remain outside Git. Updated chapter code, layout, renderer, tests, README and continuity. SHA-256 of changed Git blobs excluding this index.

```text
4dc8bc95941042d4f80357f8bdd83f67d9610895458e5004d08681b3a76450ce  README.md
071f48761a948fa084fc8d6c9ee3e23e739dd8cf4187252f9395aedf40b5e938  app/globals.css
91194e8e90fe11f9d28a795798bd4c8cdf3e9598060bc23a6494c987250bcc73  components/Instinct.tsx
5249ef081dff59982b977e016c84ab4f54f2df5746b78659e2ee7c7dfb474683  components/QuietOx.tsx
dfaa022964e6558f939f2ee0ffff8a618d2c9e0e795e65bdda78146c3020eba7  components/ox.test.mjs
00f71c46af3ca30de1190e009668d7e88ce0c93b08b04bdd5b003a665217a13a  components/ox.ts
c67be7d5417715216f560d8a1844a297e4d59354cd46775daa348071318510dd  components/oxShaders.ts
3c9ac9400e07eadc1ca6ba5018823bd08db8c66f10cb00d0a49b915123ef55e4  docs/continuity/HISTORY.md
165ccd9dd30fe83d74ce0563b5ee352dc3ff032ccc792a554df6e016d9e20773  docs/continuity/PROJECT-BRIEF.md
55e8c7db8d94cc0ee09b5922ed8de8e22bcd20495fa3a45d9b031f49d39eb99e  docs/continuity/STATE.md
450a666edebcaae5a35385eb1091730dda14355790cd04fdc73b05ccf5f5e1d5  docs/continuity/sessions/2026-12-17-023.md
```

## 024 — 2026-12-17 — Bilingual release candidate

- [cef4119](https://github.com/mmovasseghi/MUSKOX/commit/cef41192b470ede91b813438f6390a7a263508d7). App, guide, tests, shaders, styles, build options and documentation authored in this session from the existing project and owner feedback. Fontsource Lalezar Arabic 400 via npm package @fontsource/lalezar, [upstream](https://github.com/BornaIz/Lalezar), OFL. The release archive includes the four Fontsource license files.
- public/veil.mp3 is a local stereo 48 kHz MP3 transcode of the loop FLAC in the [CC0 archive](https://opengameart.org/sites/default/files/synth-thetic_-_beyond_the_frozen_veil_-_cc0.7z) of [Beyond the Frozen Veil](https://opengameart.org/content/beyond-the-frozen-veil) by Synth-thetic. Encoded with soundfile. The stream is 1,265,592 bytes. The visual clock divides the loop into 256 beats.
- public/*-portrait.webp derived from the corresponding public/*.webp originals with Sharp, 968×941 crop, quality 88, effort 6. Horizontal alignments for aurora, glacier, muskox and vault were 70%, 50%, 76% and 70%. Original files retained.
- Local-only .qa/MUSKOX-site.zip contains the static build from out/ plus font license notices. Serve its contents at the origin root. Local .qa/remotem*.jpg captures are Chrome preview checks at 390×844. Bundle and captures can contain owner-approved contact values. Do not commit them.
- SHA-256 of canonical Git blob bytes for changed files excluding this inventory, followed by local delivery and verification artifacts.

```text
f507ec45470e9cfc2604f4c131c373184b6ec9870b503529ac62bfac35faad97  .gitignore
5c1aaec13af6efaad5bc2b8a4c8a8e492d045f61cd48bfb45e1eb28270ba842d  README.md
e10c199186fed2c9a0f19b212b408093a5106064fec850e635c89a0bf6169966  app/globals.css
0cc5c07a5922bdab0fba0a9771f1179ce46edbfcd92a05598f1a19c735daa50a  app/layout.tsx
1f5d3d529365877b8afd1ca9b75ce24020b1fad77e45c607cd270ebfd5fb3e8f  app/page.tsx
bd0da3abbd8c936ec81e2aa15177a19aebb4099bbdbb235b1ee3e2d1e99ae99b  components/Ascent.tsx
e3d4c97124e160b219de37f5c2176a5fa67a4e98981714957af731efda9ea2f7  components/Guide.tsx
578366f0ee6791f95006240042f330644f02fe06e9f73cb9e610f9047793f582  components/Instinct.tsx
0747157c38a72e8ee32cc322b6131ff3548bcd144bd940d303eaa1143ccf6162  components/Links.tsx
bcadca727eed4d5f8e56418f0f885303de710246295e340d76301b7ac29a02f9  components/QuietOx.tsx
4de94b9163928982e4f2f694afd8f308b6700882c360f7823e76eef4e1b2e0f7  components/Sound.tsx
6957e68e84a20f5abf67ecb6e592dd12b3fea721969b793ff1acaac5f39657c0  components/Vault.tsx
b26c2a7e0453d08432e6034352766a5e498c736034db23231fb85a254ae41c90  components/Weather.tsx
77e1c61b9e872083015b8099a1964b2ca18e9a8dc34f2eb9c1a38ffc21e4990e  components/World.tsx
785d811553845b229d48eaebea722958fa3af21b094942f834a2182bdc05ac46  components/directScroll.ts
2b114a73f77b801d3caaa107b4f1829c093a171a407483fb4958b6b87f85c5ff  components/ox.test.mjs
16f762d3478431c3aa6e7c8b19c414a0c62ceafbf6c5dec25b2cda44d40b4468  components/ox.ts
3949e39ec9e4242400e013a3640cfd111adf3330babe02284addcf6f2d10d1d9  components/oxShaders.ts
7cc55e578e4deaaa350aeacd05bdb5fdc82a5deb1af1c020cbdb5d7d441fe542  components/score.ts
38a9fa30c317d21993a1d7da23e16c12f76d18692308163996b0615407f4e526  docs/continuity/HISTORY.md
da0641ba85c2ecb8effe9249742c21de0106ff82f57dc29336965f9a7ae30616  docs/continuity/PROJECT-BRIEF.md
b54c34d8ed2ef7e93c9b59a0669a6fed690e7975688eb0c77571de9d0bf9d513  docs/continuity/STATE.md
d6e97f7e5950c3adebd4a880745f2b7098c25cddbc73c71cc07d8c6482c6e6a3  docs/continuity/sessions/2026-12-17-024.md
e322c60b880d793a8485d918d79b92687f5ec71e083094b3793584e77aab1d7c  lib/guide.test.mjs
0e424fe608757ef4614d0576d5eaf52b7243c7e5321d787d1fbb6ec5325ce3e9  lib/guide.ts
75b0fb7c25a5aa38897f78b32fbdf581d0f09fda153def22c2b08623b36e5af0  lib/story.ts
46281c275d074761458370dad5b9d4538c96edc354542cb023c9be027830ac51  lib/topics.ts
d00dcf6f376b66602aebc9e444084707c187aacaadf411b5b55c60aee1879054  next.config.ts
61d734cfe666187f7f1600ca69fa429d1bd86ff65eec941d358505423c65d171  package-lock.json
80db76ebc1999b2341061e805c51ebd3c36c660bab10ddb5926fe6385606f45f  package.json
72c9e55719b8ae178d6257ca87207a612a7eb8f21f1a8a99b95c42920a0a1a65  public/aurora-portrait.webp
a68d0b9c52269b217474a7a85c27ab9ad9a834086036fda33feb7cda094675cd  public/glacier-portrait.webp
ee31ff282fb3ad445ee7abc6c27c5989c0399b892a671a68770482cd4654fa2e  public/muskox-portrait.webp
5be27e9ee55c0b24229fbefe3648319d31ce2e2b1a0a2376280ef6f4c43622f8  public/vault-portrait.webp
13503b4892f16b9bf0a2b74777b1e9cd1f12d589e8eed9b8db1993e01590708a  public/veil.mp3
9bd3359b77b95b1db324a3c84fb8ec591ce767c69197846e5733f9a26fc36d1f  .qa/MUSKOX-site.zip
f4689ca91661501e056be248976296ce62bfd67730520807365c40b78226b94e  .qa/remotemasknew.jpg
843b9a9b2d26dccc8ae6a24bb977e6aec8f8420df2cb6ad7dd2ffe79c5518d4b  .qa/remotemchatnew.jpg
8a5cf5a5d6902ee90a5b490fd01481a49fa5b58acf9edf1faebbdb4ec1690f2e  .qa/remotemfx0.75.jpg
6b700fb35f108f1a30ce695aad57a6ed23140013cd2065a8c9448b550f0d9d98  .qa/remotemfx1.22.jpg
3c233fe7319e015c58e9cd61dcdf144b986d5ce148b7b1abd83a4d97b7360151  .qa/remotemhero.jpg
fc9229f578bdcfded20c504a9de3e3838560ea302103893db4d4939b2a823a3c  .qa/remotemmotion2.jpg
469441bf8e0125c70bbe5ec9cbed9dcae00f36f774994d5002db80c029b210c0  .qa/remotemmotion3.jpg
2192554d325d11643fcde9a0021d2edc69c35333a678c5a8a51a9cd06557dd96  .qa/remotemmotion4.jpg
08a446f56b25dea058dd4e485d2265c467fbc6fec0c2425126c829546ba67587  .qa/remotemmotion5.jpg
195f54a0e82632a10f735cc8742f35d000fa88a7e85aadf026ed50538758199d  .qa/remotemmotion6.jpg
58f805ae65a248f93260d396cb11a3ea8e281d69ad137875d1967aab636cb76d  .qa/remotemox2.jpg
ea937c938525266f8d30e5fc98ab443c4f37249fba839afabcc284a1e480d731  .qa/remotemreturn24.jpg
```

## 032-034 - 2026-12-17 - Production releases

No new third-party art or soundtrack. The opening treatment reuses the original mark with CSS motion. The initial publication used the archive in 024. Code SHA-256 values are from Git blobs at b1372d4, with LF-normalized continuity notes. Changes were authored in this workspace.

```text
e80ae794572d0f7820a2843dbce34fbc7d93339b8c92cd2f60b2878ea2461a48  README.md
888778bb3e381909a3be2d5fcf1db957e314040b7d3828abf84da80351c7a8c9  app/globals.css
23502e414156ab54ec75b93bf1d1eee720008b69672a869373470e1536e4f3a0  app/page.tsx
960c10dbe0ce2357bf4d9ac15a397a70c36a930dd8c8d1d23a9f55d8450c5a3d  components/Artifacts.tsx
8db8f4f0fbfd291cbd4399282adc86463d19fa0065e6bd8ab959d750106ba39d  components/Instinct.tsx
2c7d9ac4ffdd3c542b4916f6a58c2fc9625603d3c25f794ccc40ed7157be6205  components/Sound.tsx
8c60fc3862e184aede0fc928a5120d4621b04c5d7f76f54ad3bce97bd2b9fc05  components/Weather.tsx
94d6de496907bee18cb41acd976b79b43394de9209e0ca67bc1b3be72d3c7007  components/World.tsx
981470f21cc47b894607b68bbeeed3df4f2541f1b33c01ef68333eccb6aac5ca  components/directScroll.ts
b11d3028771201ad75caf8b34ad7ed64a3fb12f04868fdfce068ac4c037ed1f0  components/ox.test.mjs
8e3ce688d63bdee3ef02cfe52549e8239b89159385745468bca99fde3291078b  components/ox.ts
74e6942887269ab176a9c328d15c88f6ecb986593f2f9467a03cc715301f8763  components/oxShaders.ts
642c25850303db3ea51f97ec8c898145ca4545049f04b0af8168bfa85def8a87  components/sculpture.ts
3bf436c1fd2d5d6213b4b89775801aa259c7d28584d4bd3ce05d7a71ff2074f1  deploy/nginx.conf.example
825e59c9b907340a2904364b09e50d204b350e78bee9add3c19c93083e369c48  deploy/package.py
21f94499bccb99f0c3853d80358dcbb7675b27b8cbac14979947e3334fea3811  docs/continuity/START-HERE.md
4a3b6b97b00a04eeca1407e3d6147e0132dc645127ec9db193f5fd5d21fc03fb  docs/continuity/PROJECT-BRIEF.md
053eb2c6f32763598e99e46ecb5b6fc631ef39f6b3c12e49d98c24f840648bf0  docs/continuity/STATE.md
1943fa3fa09723b3d043b1d46f7ce864fbc0afb72ccff5ec7ed7460773e0f87c  docs/continuity/HISTORY.md
c7e07f016ba99bd004a2b1172b05ed3afe132abc6775f91f244fb2868c9666ab  docs/continuity/sessions/2026-12-17-032.md
65d8b4a7106773191f457e3890c148b504697d02be806591fc3b2739a60ceb03  docs/continuity/sessions/2026-12-17-033.md
```

Local release archives made by deploy/package.py from Next static exports, replaced in sequence. Private QA captures from Chrome on the live site, excluded from Git. Do not publish the ZIP, built bundles or contact screenshots in the public repository.

```text
070c71936d03539d3f845e8b642cf19353cb1f9107e18115de0c6267d806f993  .qa/MUSKOX-site.zip (cc9ba09)
a1caa8d69c5952f306971c83935af05115e0cb5dd113446660332604fd32798b  .qa/MUSKOX-site.zip (5b5d9fb)
fdb665600724216f63fd54b8bec0e72c723306cdeb2cf2691c73dd89b3ffcb00  .qa/MUSKOX-site.zip
3e9704dc8be6faddc8fd3b3c891fefa844d93247cd5ac61628464047f389a551  out/index.html
3e9704dc8be6faddc8fd3b3c891fefa844d93247cd5ac61628464047f389a551  .qa/elapsed34.html
e44684889af4a7b78cf52ab881a3540de81ceb3f40729f906873499711a70575  .qa/loader33.jpg
75efa3e758d74045dac8c49de7d0d2e9f105d0c02f598f303093c18c0ca36924  .qa/end341.jpg
cf92322033c872952cc474a17a3cb6bffb9214d45ae23eb8a4d1c954204ddf55  .qa/end342.jpg
c482a051c6f82005c4f0e3e2adb8b9270e9e2fdb49bb5b44e0aec4a3cf4fe7d0  .qa/end346.jpg
a841a40cf487399cb401c02507d4c84c7365e4bc2aa313f415c2ee0a5b586d6d  .qa/stress341.jpg
74f91c6c08e34f8f2ed41b694bb2dcd16ef1ab3927ec4bbdf072df1428dbacde  .qa/stress342.jpg
b2377e551a56ec19809869479576a739f5fdfd145ba5373d9b020c0a9a379f8c  .qa/stress346.jpg
e0a509b04ac19de32341e7a443fe8bbbc712635013cbefcde2670e5a94806a01  .qa/nav33true2.jpg
35f172c05a8849bc2f20fe798ccbaeb9a1d0949aca4dffd4a90f5a265acd95d5  .qa/nav33true6.jpg
60e4ea51c466ed47ed1896d9fe37b973d9ed3962db2c0867d67b9bde6c1d6989  .qa/nav33false2.jpg
d02c4f13a3e94de874a0484f1d6774555e21f35756d17806cd91bced37278d11  .qa/nav33false6.jpg
```

## 035 - 2026-12-17 - Touch pacing

No new visual or sound assets. SHA-256 of project code at e665d04, LF-normalized notes, local Next export and private package, local Chrome timing script and public HTTP verification copies. Build and QA files remain outside Git.

```text
d9b1e094970c0fd57a2b16a1d1cf6d6c5821cb2bf9b1499e959c67ba6a641bf1  components/directScroll.ts
0987f8bc372a445e129b453eb101b0b2093213af8d55eac9f45c5a0970c5d866  components/touchMotion.ts
a50543ddcf357303420ac6a1877ae07e58e8b87d9eb53271c4e0f0cadb35be02  components/touchMotion.test.mjs
a68cec28f7dec7479ef5badb5b8e7034cb01e903c6776188d1c2953851bf6f8b  docs/continuity/HISTORY.md
c750cb3e8593d5302bb37be71403672fa38fba756618096623094eaaf3d8dd59  docs/continuity/STATE.md
dead68556d292f07f4c9b51316c41804d9c5c9d76b6c2e5d2517b19b7774d424  docs/continuity/PROJECT-BRIEF.md
2d696b55cbbfaca1dbeb3120f3010898b78e3cab14b32a3e8ced55d046e4c82b  docs/continuity/sessions/2026-12-17-035.md
3b8d3e45d497ac8f863debc7bdd0bd6a8f2abfd5cfaa838c678a301c285267fd  .qa/MUSKOX-site.zip
3c79082c71d84861cbe4fec5b278d9e4ab7927162da2fa28525b2722e51f210c  out/index.html
e0bdd8e61f57d7a88a03e0433e9ba8e18b8e3197b2514c07140b2b2441dfd7d0  out/_next/static/chunks/app/page-ae2824dcd1e0020c.js
bc1350e53470f5ca7ce501bd8db668e7271af9ad8252f2f154da1f2432319e65  .qa/timing35.cjs
3c79082c71d84861cbe4fec5b278d9e4ab7927162da2fa28525b2722e51f210c  .qa/live35.html
e0bdd8e61f57d7a88a03e0433e9ba8e18b8e3197b2514c07140b2b2441dfd7d0  .qa/live35.js
```

## 036 - 2026-12-17 - Persian entry and phone camera motion

Original procedural rendering using existing artwork, no external media. SHA-256 of source blobs at 739196f, LF-normalized notes, local production files, verification copies, local diagnostic scripts and selected Chrome captures of production. QA and generated files excluded from version control.

```text
3349b3427524c086e259cd4fc693efb86a5b9ac32f4bcc3bae69e2762ebf6642  app/globals.css
b0dda76531832209a0f8da76c5649c7037eaa273a9daaa629327ceaadaac6245  app/layout.tsx
2976849c262bf3f57bf9fc47617298dd3fc06818dc330d5993a7bfe5e1db1577  app/page.tsx
c60abeeebbeff31ee07a7309b717221c6d38c07907731eadf3d5b1ab3a8a611e  components/Drift.tsx
617b0e50a689616abf2a0e66835f26ac08f48c2428da7a05c60de9f032c5be83  components/Instinct.tsx
ea9127befda9b03fd434d1177b30a162c2ecab7e64ca3bb59449d3860b47bb33  components/InstinctSky.tsx
f84424e4c8e2ef38a86b9ebbb0b82fe414b89013f5587bbceb7aec78fc6974ef  components/Starlight.tsx
daa210ff5160a8daf8a173aff01721c4931a8bb2d20be543c4a3b53e87c936c4  components/Weather.tsx
9d95f9315ea23983a92f585af2b5b35976d93015fbce4e6a944cbdb5e145483e  components/World.tsx
21bf4e644fd5cdb83ed81b5b56b330c29e5afbae5bf33aab86a855133c5335cd  components/directScroll.ts
0dec34dc15d6b0d7ab67c7f7bf10dea1ba117b093c15de328c0c7eb047fc9cab  components/oxShaders.ts
4381b4a36e7ec7a43f7aff2b7e36517013460cfdf8b7081d79f38ca9183dc7c8  components/touchMotion.test.mjs
979e85e02faebb3ee2ad11f0dde5d86e2de4d840fdaa0c840f583bc07028f9fc  components/touchMotion.ts
227aee42e8db39c9a41b84b4d7a760afba60420eb03f9a65c43da133101bd737  docs/continuity/HISTORY.md
164ec30afb3246e2e68ce2f0627a00f6647b10762ce7fe33d9e598ba836f77d1  docs/continuity/STATE.md
7226761fdbcd9318904d9343cd086093c62fa94cd51972e7d997b4f4d10b7a62  docs/continuity/PROJECT-BRIEF.md
227161782c118ca3a1939cbff198cd0f195f0693e91e08b943004230f83affe2  docs/continuity/sessions/2026-12-17-036.md
3b2271d850f35c02acca6eca89cd887696646a46e9b1cfcd9536adb47c54d51c  .qa/MUSKOX-site.zip
06fb4980b21934bd5724f6affdfa101b19662c81d198e9744c1b49f715274ca1  out/index.html
8703d51969b4ae59c14ed1fbb6bde5d2b8292895ff3824bbbcc49d979731896e  out/_next/static/chunks/app/page-6489ab1f045491a7.js
06fb4980b21934bd5724f6affdfa101b19662c81d198e9744c1b49f715274ca1  .qa/live36.html
8703d51969b4ae59c14ed1fbb6bde5d2b8292895ff3824bbbcc49d979731896e  .qa/live36.js
147e0e4cf700c35a8b80362d0bf585c8c9c8bfc2954fa3df6f4b4538bfa35d74  .qa/css36.cjs
fe1a3bd2605d8893ca3e36173ef2b68812ecd331fc237eba05b9c36c63a82378  .qa/frames36.cjs
444fc199bb3269759a19d4e7d5953e934ae911c9fa2fffa7b6f97c592034ea76  .qa/ice36.cjs
a473286bbc261ee08bfca66e22c964ac5fdfdc4656d46b389e37f51df5930918  .qa/isolate36.cjs
49cb245da7ea8bd11e70f675533c5b48fdd59c6b0a3f86620fd77f0073eb2f8c  .qa/log36.cjs
ac79c9ee9d137a63ab46bdf69d3785d3e0b4514db06850755b4f577af719861b  .qa/navigation36.cjs
6e417855e87f47f4f84d6ad8d4497f27c17866bc8c0bf56df523d6e32bad50e5  .qa/perf36.cjs
635aac6c4c8d2c7e1069256bf551b6a43bc7c2643b3e521eebcae9957210a794  .qa/timing36.cjs
359bf1d3c76e6da36b6686cb6494ec56157b6e517a7e2a6a3ce9c687bdd48552  .qa/warm36.cjs
2bb7a74536f199e92f8588ae9c4e6347b5ecaebe02f53dee800436f2fa9305b6  .qa/live361-1040.jpg
0f1082dd47ab262f30aa33a3937e0462443d83fef1594fbb799f5e64bd9d4861  .qa/live361-1380.jpg
7fdbf037014dab421c26d71e96af10aa9ab19d0bea92560b05e2c3f534c554ac  .qa/live361-1650.jpg
9ac878d2bd73747cc6ce49c411446bdf4e704efbc1852744aa2119fea570b967  .qa/live361-2700.jpg
7bf6c13844db070453b1b55dd2ed698ccdd71265942c99afd5bee0d451cb9a20  .qa/live361-740.jpg
3c7af7ada6b0bfec90b8a437f6f2fb4f329880111fd0eaed3b35b11eb227d18c  .qa/live362-1040.jpg
13257f1caf8a09be5a1f257a57e445134a0c31b95e7914512e06aa3b6df76e29  .qa/live362-1380.jpg
8ccd27107db5d42af5db3de37817f9840f0a76fa0e88c106834c1130923669de  .qa/live362-1650.jpg
2e157c7d20d60a654b8be19da0fe1f6b1d305ee845b7e338bf75ce5c6490f8d0  .qa/live362-2700.jpg
22f9ead2d343c5bbb82f4037213d475919533b5b7908da4eebafd6d5edc6aead  .qa/live362-740.jpg
ff1b56f84338dd2a9f151b82514fe04fad60a5cb370e369c10e9454bb65c0a53  .qa/live36home.jpg
```

## 037 - 2026-12-17 - Camera and staged reveals

No new external media. SHA-256 of source blobs at c088dfe, LF-normalized notes, private local archive and static exports, live verification copies, local Chrome script and local and public-site frame samples. Generated files and captures excluded from Git.

```text
d592d03bc130f20ac965fa8374fb35c74bb93cbb020ff92794f30103c4fed7bf  app/page.tsx
c074d6d0bc193e4ddbd78140f866fda7b3cbc3ea60086e817a08f0b815c60e39  components/Artifacts.tsx
66f64b08ac5d6a833e880dfe64286dd2f09ee9f1fad610b271b93353ca909fe8  components/Ascent.tsx
6e6675e0587b6f1eb2d45c2a1bfdbb50e5f6528b65ec80a96c56468cdab9afc3  components/Vault.tsx
3da5c2ed56c60591719b192ed6ac11a85cdee9491fd4f772eae7898192923f7e  components/Wordmark.tsx
decedd0b14137350a3ba423edcc59249d5158b8f14c824c27d90b227c532546d  components/World.tsx
c03e3e298b95511cab35405933b742ab132f5f1e9000216cfbbd1e5f98fd9683  components/choreography.test.mjs
871a01a94368dfa9fe2748c9ba8d0065beb19e88bddc0f0982efa2947ca7e70f  components/choreography.ts
67abdc0f4ab788d3db98987459f10bd6ad9d73e05db631fa6308ddeb7b63698d  components/directScroll.ts
afb23e37798e37828b8de6043df76f7c8636257d142a115568ebb427dc9484f0  components/sculpture.ts
bf4d6b2cb676cad93e0447d14592154a5cecf53597e72db0391bb6ff431eb0f5  docs/continuity/HISTORY.md
f44abb041413cb2dba5974b39a7f7aa1184f582f42890cbdb8fa0be300c97232  docs/continuity/STATE.md
1f35ae7dfdacabc78fb8fd44bf54f640914cb618366c6a3da755a36746f46619  docs/continuity/PROJECT-BRIEF.md
7b6ab7806b171950c5c2f9f427f0a6bd627b5c6d9b7bad9e808ac592564b31ea  docs/continuity/sessions/2026-12-17-037.md
a6a444124e2f9ee4ca01874e34d61cd224944337e0a590132112bb41f445b3e0  .qa/MUSKOX-site.zip
9702b9af3e8ddc019fa6d61410a4bc6a774dd68e1e422531440d3020e84c9c74  out/index.html
8fc2e9e459e658bb14e92179e81b95b992d4b04dfaae413e1c2e14594d65074d  out/_next/static/chunks/app/page-b78150a8fbee5369.js
9702b9af3e8ddc019fa6d61410a4bc6a774dd68e1e422531440d3020e84c9c74  .qa/live37.html
8fc2e9e459e658bb14e92179e81b95b992d4b04dfaae413e1c2e14594d65074d  .qa/live37.js
d8458770e372734647f6f5711fcb4c660c07dee4846c000a03e48ebb30891388  .qa/frames37.cjs
eb330f75c6be89de68d728cc4408b8ffa9b6b698b741cb250a11c8c535f95540  .qa/live371-1150.jpg
92465666b1f3b22580fefafd8a7d05762420b0b7c29ad17d399914ce2b004464  .qa/live371-1750.jpg
ba94387f9be8891a5d5b0bc6d9820a4dedcd5a34728919afd1e7db3e954aa4e9  .qa/live371-2100.jpg
6bf1586f261edb3843251075972824130fcf191814fabedb16b7880f9223564c  .qa/live371-2460.jpg
f048b8d5490412508fc65ffbdffd3ee8ea5f10285c6d5ae6644aafb66099d1f1  .qa/live371-3350.jpg
50b6e06dc98228e8d73546db40df95ba7e12f7b77c5263d12fb38300f5cf40aa  .qa/live372-1150.jpg
8a825b990432a5f7be3a7fd03e0f9e60e3b42b84134102fab520075fe07fd17e  .qa/live372-1750.jpg
a8581a97ceeea0e0546c03a4f701e02d9d897b7b4ee55ed28435b91503cf845d  .qa/live372-2100.jpg
c4383d74426da4b9467568f091594835b158dd06a41342ad9997c30c2a332957  .qa/live372-2460.jpg
a31bed71610b3c73a853bfa0537d6cfdec49f2ca517afad1ff914f159a68f4e5  .qa/live372-3350.jpg
9e5b574b6e3120f49f9fedda8c290775e34891cd614301eca640471b0b39b064  .qa/live373-1150.jpg
ad6898e14b88eecae573e6ecc20b2001781f88f69c2f1d0b33bd9fe718526e43  .qa/live373-1750.jpg
e971ffac7accd18d5ed4cae777e8912b879d471bd2afa1430868a7f07e29c396  .qa/live373-2100.jpg
9f9ccdfee0a5f8db7a98b0a7c5ee5505306d8700a95ecd50e382fc3ebf328607  .qa/live373-2460.jpg
3b6e579a7101b8153871a0b24f087e0adb715bd769b2946b32f091ef8672a97e  .qa/live373-3350.jpg
f0a721e61c8a6559d6df4d13f440868df85e524b37e75cf2c694a26a2404f83d  .qa/live374-1150.jpg
86efe968409f5b685585574ad6b6ec9f78b18cffc71a9aa5691f49940e76a35f  .qa/live374-1750.jpg
ade8240e830c75d843ea1cfe820492f1151b9a7c9647348c6d7146812d3c0ee2  .qa/live374-2100.jpg
6b2345ed6c52ce37be7585a77787571ad64f71705d3ff200094ede2b121a3d64  .qa/live374-2460.jpg
283486a05ea3bca3cdfb27b347c79cbb1851d5ef6eb743f4d5dc77c30ff139aa  .qa/live374-3350.jpg
34070994c7916ecdb0ae8d06744ec3f25b9621054279e0455189a5aa5519b110  .qa/live375-1150.jpg
d7d53a70c24e142dd10bd98a90b8dafbcf98e936d6aed3fb89d39facff978cdc  .qa/live375-1750.jpg
f47b844f68d272c28b22f201394bc7a61b1893d0232a1cfed840752152cb3e38  .qa/live375-2100.jpg
6d235c66a94b4c58192313aafc212e28ccbbabbdc7e8baa30d8c20fa09356294  .qa/live375-2460.jpg
a9b1a4833eea4c24fbed6e02f93215e40c39a342a72d781810f07c449294fb6b  .qa/live375-3350.jpg
33edcd0e89752dd7946f477eb40f0fb2eb95ce3cab79141b1da014810f6d786c  .qa/live376-1150.jpg
3b85718d114f1a5078785486342373270985e839ece07ba0a561f94cf9280128  .qa/live376-1750.jpg
9631a85285c53de3ba952a329a3770b1fecd3195dc1f4f125cf9789c253c0fc3  .qa/live376-2100.jpg
efb0951b1c5667b84f30113005e2465449edddeed5c5ec09c0552738e942e202  .qa/live376-2460.jpg
17bc27a5f0d6001df54c07321da82f64c90f78c4224df96b0cce8eb6e23e1ebb  .qa/live376-3350.jpg
568ee80c38841d733ee4b9be6f1b0fb9918e9f6441cf911cc095c86f66394319  .qa/live37home.jpg
6c628700b3261fb0471d5bad79c36ae0a7e8945109c269a6c9bb586d63bb82df  .qa/shot371-1150.jpg
5d3f4ab25316f9dae342cc2090bd872e3cfc4de85a5c103dd1f2c90115674955  .qa/shot371-1750.jpg
e978b7b1dc9c600fee3fd04b61f037b3ba0bf71659ca9c5f2b8c5dbb3e3c366f  .qa/shot371-2100.jpg
2685e963e2ae5a49a83acac0927e6f4268faf9f61b0ca6d52a0a53dc5b624b1f  .qa/shot371-2460.jpg
8e7d6610ea2c16773aadd2ccc7161ca1e025e05fb1ee06573bbe4cdbfedc182e  .qa/shot371-3350.jpg
74abec290ece69160abfdde665e57611a6c9db74698c43d2c3462d05f36972a3  .qa/shot372-1150.jpg
eb65590ecebcbdf0fa9ef13ef8b9bce6222cb983e23ccc772cfa0cafde88a1d5  .qa/shot372-1750.jpg
67cd5d9e3474023ba26a16c9748e23ea26a5ca98f13b965808940f46b58c849f  .qa/shot372-2100.jpg
2370b8619201096bc1a5f3c21ff069abdcbc94bcd7a0835e1ed92fc16cc29aa4  .qa/shot372-2460.jpg
58b63e1e579b1ce0554f680726d0fe37bd40636eab8dc9520f82062ae5913374  .qa/shot372-3350.jpg
561abfa8a1044ed57d3aa933bef7dbdb9d2df1f404defb70d2c3f763cb31b316  .qa/shot373-1150.jpg
b4bf013ee4c17f2ea901f3b08855d5f080d288425534632ea7176b79a7e29832  .qa/shot373-1750.jpg
b8c2c6c226d6452229f7e8f45c23be21c8ba0052893a4e33add54e037a2a9fa8  .qa/shot373-2100.jpg
fb1338a20e673931234e9620e8b20bc7de08eb3219f5c69f7143fd17c15be189  .qa/shot373-2460.jpg
208c231eedfc74f0a6dd0523be7b900f7946b622905e7c25cae9f06a2a84a502  .qa/shot373-3350.jpg
7e512df6b24782fbcf043a9829705deec35a0594cb940c387de81d6fdcd470f8  .qa/shot374-1150.jpg
b92dcd0651a7b6f79cb017d664a2303f1d87f724a41f9879882732f8327e79db  .qa/shot374-1750.jpg
1421ef6b566d7077306372c0732c2a134ef14443ba503f4452c0a66225f386dd  .qa/shot374-2100.jpg
9910b4c06ef8067d79ab3b81235a616fa9ca94656261b4da20f2884645ca8708  .qa/shot374-2460.jpg
275130a21c920007220c53afc71ac4377e57cf129100c5ce586085eeb04e6456  .qa/shot374-3350.jpg
1ca04afde1a2793c340d49993626eee08a8640eb3e958f54f553f213202f339d  .qa/shot375-1150.jpg
f09b24a1c0741f4f4536e713fbb5b9f3475836b95f93921bb2489142a57baec5  .qa/shot375-1750.jpg
df33dbc06e0ad4aa9798e6195d32bbc23d7bb36a436f1e6ed69ebddd82003352  .qa/shot375-2100.jpg
ee0b297983efb2b2eb3db878c71df09e43a9e1982fbfb80d9f5306ade9c864b8  .qa/shot375-2460.jpg
165fbf7f43308980613d36b2b47f688edaf8a68b7ac4547f574044dbedc6d80a  .qa/shot375-3350.jpg
ae157e4f6adf2a225704793a60edb473349d1f88d796dd61ee35a1ad310192e2  .qa/shot376-1150.jpg
c4b1c945c69e14adb32025e359c9fd0eecd36938f2e873fc79af3f2a816a7c42  .qa/shot376-1750.jpg
461acddce9dd631e700a6023700250f5121654276f9c1176a570db30e8093810  .qa/shot376-2100.jpg
5a9ecbaf01515098a9f4829fc84e622f5a7d0eb973f8409c8c35f196cd366550  .qa/shot376-2460.jpg
dd8fee167c4d6e2e01d1d8bf751f88469483114bf66e688f8e84657c04ace160  .qa/shot376-3350.jpg
2ed29650f40895ebe9a014925b84c099469c6aa9a3e6a0876eee7a791ed73126  .qa/shot37home.jpg
```
