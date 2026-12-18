# HANDOFF - the baton

**Read `docs/AGENTS.md` first.** This file holds the ONE task in flight. Keep it short; replace the
contents rather than appending a log.

---

## Pick up here — 2026-12-18 (hotfix v1.4.6, committed, NOT pushed)

**Written by:** Claude Code (Opus 5.5).

- **v1.4.5 is released**: merge `aadc4db`, deploy `1c4aec2`, tagged `v1.4.5` and pushed; all
  three mirrors verified. `dev` got the EXPORT half only (`6021491`, pushed), because Yuhan's
  home-screen PWA is the dev preview and her broken saves live in that origin.
- **Cause found** from her three exports (`test/.out/rv-bug-report-*.json`, git-ignored): the
  classic door opened on a custom cast after loading a custom save, and the run saved a custom
  member as a library entry. Full write-up: CLAUDE.md, *The cause, found from her exports*.
- **Fix:** worktree `../rv-simulator-v11-hotfix-classic-door-cast`, branch
  `hotfix/classic-door-cast` off `main` (`1c4aec2`), **1 commit, not pushed**: `a6877ff`
  (`loadClassicCast`, start guard, `rescuePaletteEntries`, bump 1.4.6, README, release notes).
  `index.html` there is in dev mode, uncommitted.
- **Verified:** smoke 1823/1823, 8 mutations RED, build; headless Chrome from a seed built off
  her report: the Red Velvet door shows Red Velvet after a custom load, and a broken slot loads.
- **Not verified:** her phone, on her actual saves.
- **Next (each push needs Yuhan's OK):** push the branch for a preview; release
  (merge `--no-ff` into `main`, deploy, tag `v1.4.6`); merge `main` back into `dev` and push,
  so her dev PWA gets the fix and can read the three slots. On the merge-back, the feature release
  is **v1.4.7**: rename it in `docs/PROPOSALS.md`, `docs/V144_PLAN.md` and CLAUDE.md *Project
  Status*. Then the hotfix worktrees and branches can go (`scripts/hotfix-worktree.sh status`).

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
