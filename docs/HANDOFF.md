# HANDOFF - the baton

**Read `docs/AGENTS.md` first.** This file holds the ONE task in flight. Keep it short; replace the
contents rather than appending a log.

---

## Pick up here — 2026-12-18 (v1.4.5 and v1.4.6 hotfixes released; dev level with main)

**Written by:** Claude Code (Opus 5.5). **Branch:** `dev`, pushed. **Uncommitted:** nothing.

- **v1.4.6 released** (Yuhan approved): merge `c25c968`, deploy `28d5393`, tagged `v1.4.6`.
  Fixes the classic door opening on a custom cast, which wrote the unloadable saves; and reads
  those saves back from the palette. CLAUDE.md, *The cause, found from her exports*.
- **v1.4.5 released**: deploy `1c4aec2`, tagged. Save export, load failure names its step.
- **`main` merged back into `dev`** (`a1f13ad`); the feature release is renamed **v1.4.7** in
  PROPOSALS, V144_PLAN and CLAUDE.md.
- **Verified:** smoke 1824/1824 on `dev` after the merge; `verify-mirrors.mjs` after the deploy;
  the dev preview serves the merged build. **Not verified:** Yuhan's three broken slots on her
  phone (her home-screen PWA is `https://dev.idol-dating-sim.pages.dev/`).
- **Cleanup left to Yuhan** (deletion is a red line): `scripts/hotfix-worktree.sh status` lists
  `hotfix/save-export`, `hotfix/classic-door-cast`, their worktrees, and the stale
  `hotfix/year-wheel-start-blocked` worktree in a temp dir.

### The exact next action

Yuhan reopens the home-screen app and loads the three slots. Then v1.4.7 planning:
`docs/PROPOSALS.md` §15 (random events as a story passage, from `2be2a65`), §14, §12, one
measurement at a time.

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
