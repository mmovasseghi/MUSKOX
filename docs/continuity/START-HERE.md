# MUSKOX — start here

Last checkpoint: 2026-12-17. This is a durable, sanitized reconstruction of the available conversation, not a complete verbatim export of ChatGPT. Some earlier turns were unavailable in the current context. Do not fill gaps with invented facts.

## Redesign branch — 2026-12-17

On `redesign/arctic-v3`, start with the Next.js app in [app/page.tsx](../../app/page.tsx) and the current README. V4 succeeds the V3 preview. Check STATE.md for the latest verification. The production cutover to https://muskox.weswapx.com/ is recorded in entry 032. The V2 deployment pointer below is historical.

## Read order
- [AGENTS.md](../../AGENTS.md): mandatory workflow and recording policy.
- [PROJECT-BRIEF.md](PROJECT-BRIEF.md): identity, design direction and requirements.
- [HISTORY.md](HISTORY.md): chronological decisions, user requests and prior responses.
- [STATE.md](STATE.md): verified implementation and blockers.
- [ASSETS.md](ASSETS.md): artifact inventory, references and recovery status.
- [index.html](../../index.html): historical prototype.
- [Nginx template](../../deploy/nginx.conf.example): example for static builds.

## New chat prompt (copy)
«من سینا، صاحب پروژه MUSKOX هستم. با اتصال GitHub ابتدا فایل AGENTS.md و تمام فایل‌های docs/continuity در مخزن mmovasseghi/MUSKOX را بخوان؛ سپس در SentinelX کانتکست sxc_E01WZ3F7 را بازیابی کن. وضعیت واقعی را دوباره بررسی کن و از همان نقطه ادامه بده. هر پرامپت، پاسخ، تصمیم، نتیجه، لینک و فایل جدید را طبق پروتکل آرشیو ثبت کن. به هیچ عنوان به WeSwapX آسیب نزن. هیچ اطلاعات حساسی را در مخزن عمومی منتشر نکن.»

Repository: https://github.com/mmovasseghi/MUSKOX
SentinelX checkpoint: sxc_E01WZ3F7 (revision 1 at initial save). Restore via the connected plugin, not from a guessed host.
Private originals: owner-controlled downloadable backup; do not assume the public repo contains all original files. Ask owner to supply the private archive if not available.

## Deployment pointer — 2026-12-16 (IMPORTANT)
The live site has been replaced by the original open-Arctic V2 redesign at https://muskox.movasseghistore.com/. **Use `experience/v2/` as the deployed first-party source.** The repository root `index.html` is now a retained LEGACY prototype. Current source SHA is GitHub commit `d8b0dd8954f107ced9a053448d2197855eb709fa` (documentation updates after this commit do not alter site). On the origin the pinned Three.js r187 vendor bundles are present; fresh installs run `experience/v2/setup-vendor.sh` on a development machine. Public hosting is isolated to the MUSKOX document root; never alter the shared WeSwapX miniapp and financial service. Current visuals are stylized and still need owner-level visual review, not yet a photoreal AAA-complete experience. See HISTORY entry 015, updated STATE and ASSETS for full verified details.
