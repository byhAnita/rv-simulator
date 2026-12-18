# HANDOFF - the baton

**Read `docs/AGENTS.md` first.** This file holds the ONE task in flight. Keep it short; replace the
contents rather than appending a log.

---

## Pick up here — 2026-12-18 (v1.4.5 DEPLOYED; cause still unknown)

**Written by:** Claude Code (Opus 5.5). **The task in flight is this hotfix, released as v1.4.5**
(Yuhan's call, 2026-12-18), so the feature release in the block below is now **v1.4.6**.

- **Bug (Yuhan, phone):** a custom-door save (custom main member, `chaebol`, multi-line custom
  identity) shows *"This save's cast could not be loaded"* when loaded from the cover page.
  **Cause unknown.** Not reproduced by a headless UI playthrough of that setup or by twenty
  hand-built save variants. Length is not the cause: no limit exists on that path. The only failing
  shape found is a custom roster entry with no `profile`, and no writer of it has been found.
- **Worktree:** `../rv-simulator-v11-hotfix-save-export`, branch `hotfix/save-export` off
  `origin/main` (`cfb61de`), **2 commits, pushed**: `09d9755` (the fix) and `1d4c71c` (bump to
  1.4.5, README *What's New in v1.4.5 (hotfix)*, `releaseNotes.js` entry). `index.html` there is in dev mode and
  uncommitted, per the hotfix procedure.
- **What it ships:** Export button per save slot + `export` in the `?debug=1` panel (JSON bug
  report, `src/utils/bugReport.js`); the load notice names its step and logs `rosterShape`; the
  custom identity field is a textarea (an `<input>` stripped line breaks). See CLAUDE.md, *A failed
  load names its step*, there.
- **Verified:** smoke 1814/1814, 15 mutations RED, `npm run build` (80 modules), headless
  Chrome: line breaks saved, Export downloads a report with no API key, a broken save logs
  `step "empty cast"` with the roster shape.
- **Preview:** `https://hotfix-save-export.idol-dating-sim.pages.dev/?debug=1` serves
  `assets/index-mZnLEC2e.js`, the same hash as the local build of `1d4c71c` (smoke 1814/1814).
- **Not verified:** a real phone (iOS download of a blob to Files).
- **DEPLOYED 2026-12-18 (Yuhan asked: her broken saves are in the production origins' localStorage,
  which a preview origin cannot read).** Merge `aadc4db` (`--no-ff`, hotfix -> `main`), deploy
  commit `1c4aec2`. `verify-mirrors.mjs`: all 3 mirrors serve `assets/index-mZnLEC2e.js`, 51/51.
  **Not yet done:** tag `v1.4.5` on `1c4aec2`, merge `main` back into `dev` (both need Yuhan's OK).
  The real fix, once her export arrives, becomes its own hotfix **v1.4.6**, so the feature release
  moves to **v1.4.7**.
- **Her home-screen PWA is the DEV preview** (`https://dev.idol-dating-sim.pages.dev/`), so the broken
  saves live in that origin, written by v1.4.4 code (`origin/dev` was `cfb61de`). At her request `dev`
  got the EXPORT half only (bugReport.js, slot Export, debug-panel export, i18n, smoke guards);
  `App.jsx` is untouched, so the load path is still v1.4.4 and the failure is reproducible there.
  The rest arrives with the merge-back of `main`.
- **Next:** Yuhan phone-tests the preview, taps Export on the failing slot and puts the file in
  `test/.out/` (git-ignored). Find the real cause from it, add a regression test built from her
  save (RED against `1d4c71c`), fix on this branch, then her release steps (merge `--no-ff` into
  `main`, deploy, tag `v1.4.5`, merge `main` back into `dev`). On the merge-back, rename the
  feature release v1.4.5 -> v1.4.6 in `docs/PROPOSALS.md`, `docs/V144_PLAN.md` and CLAUDE.md
  *Project Status*.

## Earlier — 2026-10-22 (v1.4.4 released)

**Written by:** Claude Code (Opus 5.5, main VS Code session).
**Branch:** `dev`, level with `origin/dev` apart from the post-release docs commit (unpushed).
**Uncommitted:** nothing.

### Done

- **v1.4.4 released 2026-10-22.** Yuhan phone-tested the branch preview and ran the release:
  merge `eb0a702`, deploy commit `cfb61de` tagged `v1.4.4`, `main` merged back into `dev`.
- **Mirrors verified:** `node scripts/verify-mirrors.mjs` - GitHub Pages, Vercel and Cloudflare
  Pages all serve `assets/index-DJFrklfE.js`, 51/51 files, every JSON parsed.
- **CV revised** to `docs/.resume/v1.4.4.tex` (gitignored, never committed): 1,800 assertions,
  the P3b ablation, the P7b blind read. Not compiled, so the one-page fit is **unverified**.
- `index.html` committed back in dev mode, as after every deploy.

### The exact next action

Start v1.4.5 planning: `docs/PROPOSALS.md` §15 (random events told as a short story passage,
from `2be2a65`), §14 (verbs and the trade's words), §12 (`summary` in the player's language).
One change per measurement. Still open: Yuhan to confirm the P7 reading of "first-person view".

### Not verified

- P7c is not measured live (a deletion she asked for).
- P1 (address ladder) and P2 (stage behaviour, chapters) have **not been played live** for
  whether the model walks the ladder or holds a Stranger at a distance.
- P10 not seen on a phone; zh/ko prologues (P6) unread by Yuhan; ko is not native-reviewed.
- **Grader suspect, not fixed:** `real-name-vocative` fires on a real name in a non-idol world's
  dialogue, where P1's Q2 rule makes it correct.
- 0 affection falls in live runs (`docs/PROPOSALS.md` §1), unchanged.

### Decided, for v1.4.5 (not v1.4.4)

- §15 random events as a short story passage; §14 verbs and the trade's words; §12 `summary` in
  the player's language (starting with a blind read of rounds 10-25). Measured separately.
  PROPOSALS §9-11 deferred.

### Standing rules from Yuhan this cycle

One chaebol family (A1); Korean given names in non-idol worlds (Q2); address forms only inside
quotes; no named strangers; no clothing in member description; no agent adds Chinese or Korean
prose to prompt/world/group/register files without her review; never tick a ZH_REVIEW box or edit
`docs/zh-review/ledger.json` by hand; replies short, conclusions first, **unverified** marked; say
"good point to compact" after each batch.

---

## Found along the way

*(Add anything you notice but were not asked to fix. Do not fix it.)*

- **P7b read:** her one stiff P7b opening was a `像是…` guess after a plain sound; 2 of 6 P7b
  openings carried one in the live set. Worth a clause if it recurs.
- **`validateAndFixOutput`'s leaked-key strip misses the realistic shape** `...story","summary":...`
  (closing quote before the comma); it only matches `...,"summary":...`. Pre-existing.
- **Restaged positions do not always hold in the prose.** en campus: Irene restaged as an art
  history student said "I teach the intro seminar" (one run) and was "the senior who runs the
  student council" in another, a post another member held. n=2 of 10, not acted on.
- en tense shift and zh real-name/stage-name switching: Yuhan's call 2026-10-20 - keep.
- Place ids `greenhouse`, `back_seat` (chaebol) and `hoesik` (office) no longer describe their
  places. Ids are internal and `draws` has no reader, so nothing breaks.
- P7 live: every P7 round 1 was set in the morning, every control round 1 at 晚上九点; two P7
  round 1s opened 你推门进去. n=3, noticed only.
