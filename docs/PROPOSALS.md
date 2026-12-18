# Proposals

Changes worth making that are **not made**, because they are larger than one commit, they change
something a player would notice in a way worth deciding deliberately, or their benefit is a
hypothesis and shipping them alongside another change would destroy the measurement.

Each entry says what, why, what it would cost, and — most importantly — **what evidence would settle
it**. A proposal with no such line is a preference, and preferences belong in a conversation rather
than a file.

Nothing here is in progress. Delete an entry when it lands or when it is decided against, and say
which in the commit message.

---

## 1. Emit `statChanges` and `affectionChanges` after the story, not before

**Written 2026-09-27, during v1.4.0 step 7.**

**What.** Move the two number fields below `story`/`summary` in the JSON schema, giving the order
`scene, story, summary, statChanges, affectionChanges, socialContent, kktMessages, options`.

**Why.** A model emits keys in the order it is shown them, so today it commits to "+5 affection,
-3 secrecy" *before* writing the scene that is supposed to earn them. The prose is then written to
justify numbers guessed from the state block alone. This is the same mechanism that put a Kakao in the
prose — `kktMessages` sat immediately before `story`, the message was the freshest thing in context,
and the model wrote the scene around it. That one is fixed by moving `story` ahead of the social
fields; the argument applies unchanged to the numbers.

**The symptom is measured and it is total. Across 85 rounds — four identities, four paces, three
languages — there are ZERO negative affection steps.** 81 transitions, every one of them up or flat.
And every run saturates: in the 25-round configuration `selfId` went 29→100, `secrecy` 100→11, `mood`
72→100 and affection 15→100, so by round 22 the game had nothing left to move. The other three
configurations differ only in how far they got.

Section 9 asks for *"60% sweet, 30% realistic pressure, 10% youthful regret"* and the schema permits
`+/-1 to +/-10`. Neither is reaching the numbers.

**This is the strongest reason to try the reorder, and it makes the experiment predictive rather than
aesthetic.** A model that must emit `affectionChanges` **before** writing the scene cannot make the
number follow the scene — it can only guess a plausible one, and the plausible guess in a dating sim is
always upward. If that is the mechanism, moving the numbers after the story should produce the first
negative deltas this project has ever recorded. If they still never appear, the cause is elsewhere and
the prompt needs to say that a round can cost her something — which is a question about how the game
should feel, and Yuhan's.

`scripts/analyze-prose.mjs` reports `median step`, rounds at the ±8 clamp, negative count, and each
stat's trajectory, so the comparison is one command.

**What it would cost.** All three goldens move. It is the second reorder in one release, and each one
asks a model to restructure a long response — the 4-level parser exists because the weaker route
models struggle with exactly that. `scene` would also stop being adjacent to the fields that follow
from it.

**Why it is not done.** The Kakao reorder is justified by a confirmed, repeated live defect. This one
is justified by symmetry only. Shipping both at once means a later measurement cannot attribute a
change to either.

**What would settle it.** Two runs of ~20 rounds on the same identity, pace and language, one per
order, comparing from `scripts/analyze-prose.mjs`: the spread of affection deltas, how many rounds
move each stat, and the `direct` parse rate. If deltas spread and parse quality holds, take it. If
the `direct` rate drops at all, the cost is real and the case is weak.

---

## 2. Say the story length in a unit each language actually has

**Written 2026-09-27, during v1.4.0 step 7.**

**What.** Replace `Story length: 350 - 450 words in <language>` with a per-language band: characters
for `zh` and `ko`, words for `en`.

**Why.** "Words" is not a unit Chinese or Korean prose is measured in, so for two of the three
languages the prompt states a length in a unit that does not apply, and what those languages produce is
whatever the model infers. The same sentence is being read differently in each language, and nobody
chose the result.

**What it would cost.** All three goldens move, and if a band is written lower than what a language
already produces, every round in that language gets shorter and the cost strings need rechecking.

**Measured across four configurations, 85 rounds, 2026-09-27.** The comparable number is **completion
tokens**, not characters: comparing a Chinese character count to an English word count is not a ratio,
and doing that is what made the first version of this entry overstate the problem.

| config | rounds | median completion | vs the assumed 800 | median prompt |
| --- | --- | --- | --- | --- |
| zh `财阀` / `高压舆论向` | 25 | **1,710** | 2.14x | 7,874 |
| zh `练习生` / `慢热现实向` | 20 | **1,086** | 1.36x | 7,389 |
| en `Staff` / `修罗海王向` | 20 | **1,177** | 1.47x | 9,629 |
| ko `主线成员前女友` / `浪漫情感向` | 20 | **1,572** | 1.97x | 8,922 |

**Every configuration exceeds the assumption, in every language, by 1.4x to 2.1x.** The README derives
each per-round price from **800 output tokens**; input matches its profile closely. Output is the
expensive component everywhere (DeepSeek bills ￥4 per 1M output against ￥1 input and ￥0.02
cache-hit), so `MODEL_CONFIGS[*].gameplay`, `ALIYUN_PAID_MODELS[*].gameplay` and the README cost table
quote roughly **60% of what a round costs**. That part is not a matter of taste.

**In each language's own unit**, which is what the band should have been stated in:

| | asked | zh | en | ko |
| --- | --- | --- | --- | --- |
| `story` | 350-450 "words" | median 1,139 chars | median **482 words** | median 1,002 chars |
| `summary` | "one sentence (~100 chars)" | median **303**, up to 506 | median 141 | median 138 |

**English lands near its band; the two languages where "words" means nothing are unspecified.** en is
482 against a 450 ceiling — 1.07x, roughly on spec. zh and ko produce ~1,000-1,100 characters, which
is *in the same neighbourhood* by reading length but arrived at by interpretation rather than by
instruction.

**The summary is the sharpest single case, and it is zh-specific.** 303 characters of 2-4 sentences
against "one sentence (~100 chars)" — while en and ko both land near 140. The summary is the collapse
target, so it becomes the permanent cached ledger entry: at 300 characters the ledger is ~3x the size
the *Round-by-Round Cache Trace* in CLAUDE.md is drawn with (~25 tokens per `S` entry). This one
enforces a number Yuhan already chose, so it is the piece of this that needs no decision.

**And there is no effective upper bound at all — the round gets more expensive the longer you play.**
Across the 25-round configuration, in order:

| round | story chars | summary chars | completion tokens | prompt tokens |
| --- | --- | --- | --- | --- |
| 0 | 946 | 235 | 1,030 | 6,248 |
| 8 | 1,051 | 308 | 1,622 | 8,141 |
| 14 | 1,994 | 317 | 2,655 | 8,801 |
| 20 | 1,936 | 368 | 2,856 | 10,193 |
| 24 | 1,042 | 356 | 1,959 | 8,857 |

Input growing is the design — the ledger accumulates. **Output growing is not designed and nothing
asks for it**: the model is matching the register of a lengthening context, so completion tokens go
from 1,030 to 2,856 and the summary climbs steadily from 186 characters to 506. A player's cost per
round roughly doubles over 25 rounds, as does the reading time, and the usage panel will show her the
first of those.

So the specification is not merely stated in the wrong unit; it is **not functioning as a bound**. A
band that yields 1,994 characters at round 14 is not constraining anything.

**Not touched here, because the right band is an authorial choice.** ~1,100 characters is about two
minutes of reading on a 390px screen, and whether that is the game or twice the game is Yuhan's call.
The three plausible answers: state ~1,100 for zh/ko and **fix the cost table to match the measured
tokens**; state ~800 and accept shorter rounds; or leave the story alone and change nothing but the
cost table, since the lengths are defensible and only the arithmetic is wrong.

**What is being done now, separately from that choice:** the summary only, tightened to a number
already written down (`100-150 characters`, ONE sentence) with the reason attached — it is what
replaces the whole story in the model's memory three rounds later.

**A ceiling on the story is NOT added, on reflection.** It would need a number per language, because
the three are measured in different units, and choosing those numbers *is* the authorial decision this
entry exists to defer. Bounding the drift and setting the band are the same act.

---

## 3. Give the ledger's summaries the player's choice back

**Written 2026-09-27, during v1.4.0 step 7.**

**What.** Either keep `choice` on a history entry when `collapseHistoryIfNeeded` converts it to a
summary, or state in the schema that `summary` must record what the player did.

**Why.** A collapsed entry is `{round, type:'summary', text}` — the `choice` field is dropped. So
after three rounds the model can no longer see what the *player* chose, only what happened. In a
dating sim the player's own arc is the thing continuity is most about: whether she has been bold or
careful for twenty rounds is exactly what a member should remember.

**Measured, and it mostly does not matter: 94 of 105 summaries (90%) name the player or her action
unprompted** — *"You chaired the first comeback meeting"*, *"You visited the practice corridor at dusk"*,
*"Lin Xia responds to Irene's confession with…"*. The field is asked for as "who appeared and what
emotionally shifted" and the model volunteers her action anyway, across all three languages.

**What it would cost.** Keeping `choice` adds ~15 tokens to every summary, against a summary that is
~25 — a large relative increase in the one block that is designed to stay small, and it is the
*cached* block, so it is cheap per round but permanent. Asking the summary to include the action
costs nothing at all.

**Why it is not done — and it is now close to being decided against.** At 90% unprompted, carrying
`choice` through the collapse would spend ~15 tokens per summary of permanently cached prefix to
recover the remaining 10%, in a block designed to stay small. The cheaper half (naming her action in
the schema) is also not done, but only because the summary instruction was just rewritten for length
in the same release and stacking a second demand onto it would make the next length measurement
unreadable.

**What would settle it.** Whether the 10% that omit her matter. Read a collapsed ledger from a
20-round save and see whether the player's arc is legible from the summaries alone; if it is, delete
this entry. If a stretch of rounds reads as things happening *to* nobody, add the clause to the schema
and re-measure length at the same time.

---

## 4. Decide what the member probability engine is for — wire it or delete it

**Written 2026-09-27, during v1.4.0 step 7.**

**What is true today.** `probabilityEngine.js` computes a weighted probability per romanceable member
— `affection 40% + balance 30% + recency 20% + random 10%`, with a 0.3 floor for anyone absent four
rounds and a 0.7 cap otherwise — and `pickPrimaryMember` draws one. CLAUDE.md documents the formula
and calls it the Member Probability Engine.

**It was a closed loop, and as of §5 landing it is not called at all.** `pickPrimaryMember` used to run
*after* the LLM call, and its result had exactly one use: writing `memberAppearances: {[primaryId]:
[roundNum]}`, whose only reader was the recency term of `calculateProbability`. Nothing about it reached
the prompt, the UI, the save's meaning or the player — a lottery recording its own results so it could
consult them next time.

Appearances are observed from the prose now, so the draw fed nothing whatsoever: a `Math.random()` in
the round path whose result was discarded. **The call is removed; the module is left in place**, because
removing the call does not pre-empt this decision and keeping a discarded random draw would have. If the
engine is wired, the call site is a different one — before the LLM call, not after it.

Worse, the record is fiction. The **model** decides who appears in a round; the engine draws a name
afterwards and writes down that she appeared. A member the story never mentioned is logged as having
been there, and a member who carried the whole scene may not be. So the recency term — which v1.3.1
fixed a real bug in, and which smoke Layer D guards with a pinned `Math.random` — is computed over
data that does not describe the game.

**Two ways out, and they are opposite.**

*Delete it.* Removes ~65 lines, one documented "technique" that does nothing, a `Math.random` in the
round path, and a CLAUDE.md section describing behaviour the game does not have. Rotation would then
rest entirely where it already rests: section 3's instruction to the model.

*Wire it.* Move the draw **before** the LLM call and put the result in the dynamic tail — "centre this
round on Wendy". That is presumably what it was always for, and it would make rotation mechanical
rather than a request. Section 3 already asks for rotation in words; the measured evidence is that the
model complies in short runs, but a 25-round game is where a main member starts to crowd everyone out,
and `scripts/analyze-prose.mjs` reports each member's max absence gap so the question is answerable.

**Why it is not done either way.** Wiring it changes the writing in a way a player would feel, and it
could easily feel worse — a scene steered to a member the story had no reason to reach is the
mechanical-feeling failure this game's whole prompt design avoids. Deleting it throws away a design
someone intended. Neither is a decision a test can make.

**Measured, and it answers the question: the prompt does not solve rotation.** 25 rounds, zh, 财阀,
1 main + 2 subs, counting which members the prose actually names:

| | rounds present | longest absence |
| --- | --- | --- |
| Irene (main) | 23 / 25 | 2 |
| Seulgi (sub) | 9 / 25 | **9** |
| Wendy (sub) | 13 / 25 | **6** |

A second run, 20 rounds, zh, `练习生`, 1 main + 2 subs, is worse:

| | rounds present | longest absence |
| --- | --- | --- |
| Irene (main) | 17 / 20 | 2 |
| Seulgi (sub) | 6 / 20 | 9 |
| Wendy (sub) | **1 / 20** | **17** |
| Joy (NPC) | **0 / 20** | — |

A romanceable member the player chose appeared **once in twenty rounds**, and an NPC the prompt says
"must appear in background" never appeared at all.

Section 3 says *"sub members need meaningful scenes every 2-3 rounds. Do not let any romanceable
member disappear for more than 3 rounds."* A nine-round absence is not a near miss.

**But the conclusion is not "wire the lottery".** The model is not refusing the rule — it cannot
*apply* it, because nothing tells it how long anyone has been away. It gets `[Affections]` and
`[NPC Appearances]` (which never renders), and neither is a count of rounds since a member last
appeared. A lottery result — "centre this round on Wendy" — would steer the scene from outside the
story; a **fact** — "Seulgi has not appeared for 4 rounds" — lets the model honour a rule it was
already given, and is the kind of thing the rest of this prompt is built out of.

So the first thing to try is the third option that was not on the list: derive appearances from the
prose (see 5) and put the absence counts in the dynamic tail. That needs no decision about whether
rotation should feel mechanical, because it does not steer anything. **If that does not fix it**, the
choice between wiring and deleting the engine comes back, with better evidence.

### The re-validation could not answer it, and found out why — 2026-09-27

**The third option was never actually tested, because it shipped broken.** `[Rounds Absent]` is
derived from `membersNamedIn`, which matched a member's **Latin stage name only** — so a round whose
narration called her 涩琪 recorded her absent. **29 of 75 (round, member) pairs** in one pinned
25-round zh run. The model was being told someone had been away for five rounds when she was in the
previous scene, which is not a missing fact and not a fact the model ignored: it is a **false** one.
Fixed, mutation-verified, and written up in `CLAUDE.md`. Every rotation figure recorded before that
fix — including all six committed baselines — measured which name form the model chose.

**And the A/B that was meant to settle the design question cannot.** Four 25-round runs, same model
pinned and recorded, identical flags, one line different:

| | with the line | line removed |
| --- | --- | --- |
| section 3 broken, % of (round, member) pairs | **26.7%** and **0%** | **5.3%** and **16%** |
| reused sentences | 0, 48 | 14, 2 |

Two runs of **identical code** landed on 0% and 26.7%. Variance inside an arm swamps the difference
between arms, so nothing here supports wiring the engine, deleting it, or keeping the line — and the
earlier draft of this section, which confidently said the fix made rotation worse, was n=1 and wrong
to say so.

**What the re-validation does establish**, needing no comparison: rotation is not fixed. Three of four
runs break section 3 in 5–27% of pairs. That much is safe to state.

**So this proposal stays open, with its terms changed.** Before it can be decided, the harness needs
either replicates (three or more per arm — each 25-round run costs ~7 minutes and a slice of one
model's free tier; four of them exhausted `qwen3.7-plus-2026-05-26`) or a lower-variance metric than a
per-run rate over 75 pairs. **Deciding a taste question off a single run of an LLM is not possible
here, and that is the most useful thing step 7 learned.**

The third option not yet tried is still worth more than either original branch: **supply the
substitute, not the requirement.** The prompt *demands* a scene for an absent member and offers no way
to satisfy it inside a scene that is about someone else — the same shape as the Kakao prohibition that
got routed around until a substitute was supplied. A sub member can be in a round without it being
her round: a message relayed, a door held, her name in someone's mouth. The prompt never says so.

---

## 5. ~~Observe who appeared instead of drawing it~~ — DONE

**Landed 2026-09-27**, as part of the rotation fix. Appearances are derived from the prose in
`executeRound`; `npcAppearances` and the `[NPC Appearances]` line it fed are removed rather than
revived, replaced by `[Rounds Absent]` over every member. See CLAUDE.md, *3-Tier Prompt Structure*.

It turned out not to be entangled with 4 after all: giving the model the FACT steers nothing, so it
needed no decision about whether rotation should feel mechanical. 4 is still open, and its evidence is
better for having this done first.

---

## 6. One of the five endings is shadowed by the two above it, and one common state reaches none

**Written 2026-09-27, during v1.4.0 step 7.** Read `src/config/achievements.js` alongside this.

`checkAchievement` runs every round from 30 on, returns the **first** definition whose condition
holds, and each id fires at most once — so a run accumulates endings as the stats drift rather than
stopping at one. The conditions, in the order they are tested:

| # | id | condition |
| --- | --- | --- |
| 1 | `he_hidden_love` | `secrecy > 60 && topAff > 90` |
| 2 | `se_public_love` | `secrecy < 60 && topAff > 90` |
| 3 | `be_exposed_separation` | `secrecy < 45 && topAff < 90` |
| 4 | `oe_unspoken_waiting` | `selfId < 90 && topAff > 90` |
| 5 | `be_you_left` | `mood < 85 && topAff < 90` |

**#4 is unreachable except at `secrecy === 60` exactly.** Every state it describes has `topAff > 90`,
and #1 and #2 between them claim `topAff > 90` for all secrecy **except** the single integer 60. So the
one ending about loving each other while she has not accepted herself — which reads like the most
interesting of the five — fires only when secrecy lands on exactly 60 in a round where `selfId < 90`.
Secrecy is an integer moved by ±1..10 per round, so this is incidental rather than strictly impossible;
"shadowed" is the accurate word, not "dead".

**And `topAff < 90 && secrecy >= 45 && mood >= 85` matches nothing.** #3 needs secrecy below 45, #5
needs mood below 85. A player who is discreet, cheerful, and only moderately loved therefore collects
no ending on that round — and if she stays in that state, none at all. That is not an exotic corner; it
is what a careful slow-burn run looks like.

**What the fix probably is, and why it is not applied.** Testing #4 before #1 and #2 would make it
reachable and reads as the intended precedence (unresolved self-identity outranks the
hidden/public distinction). Widening #3 or #5 — or adding a sixth, "nothing resolved" ending — would
close the hole. **Both change which ending a player gets, which is authorship, not a bug fix.** The
five titles and descriptions are written in three languages and carry a clear authorial intent about
what each one *means*; guessing at the precedence between them is not mine to do.

**What would settle it.** Yuhan deciding. The useful thing a test can add meanwhile: a check that the
five conditions partition the reachable state space, so that whatever the answer is, no state falls
through and no ending is shadowed. That guard is worth writing **after** the conditions are decided,
not before — written now it would pin today's behaviour as the requirement.

### It now blocks something — 2026-09-28

**This stopped being a cleanup when the epilogue got a design.** `docs/V140_PLAN.md` §21 composes
the epilogue's prompt from the **ending id** plus the story mode plus the world, which means the
ending table stops being a set of badges and becomes the key an authored register hangs off. Writing
an epilogue register for `oe_unspoken_waiting` — reachable only at `secrecy === 60` exactly —
is authoring three languages of prose for an ending almost nobody sees.

Two more facts found while designing §21, both of which make the precedence question more urgent
rather than differently shaped:

- **The epilogue is handed no ending today.** It is triggered by `specialEvent` (two reachable
  types) and `checkAchievement` (five ids) never reaches it, so the five conditions currently
  decide nothing a player reads except a modal's title.
- **The state that reaches no ending is also the state with no way to finish.** A discreet, cheerful,
  moderately loved run matches none of the five *and* fires neither special event, so it has no
  epilogue path at all — the hole in the condition table and the hole in the trigger are the same
  run. §21.2's *End this story* entry closes the second half; only a decision closes the first.

---

## 7. The option fallbacks are English in every language

**Written 2026-09-27, during v1.4.0 step 7.**

> **2026-10-20: the probe half is DONE.** `rawResponse` was read, as this entry asked: 7 of 64
> `deepseek-flash` rounds in one window were complete responses (`finish: stop`) with **one
> stray `}`** after an Instagram object, which closes `socialContent` early. The fallback is
> now marked `parseFailed` and `isUsableRound` rejects it, so `bad_response` retries instead of
> rendering raw JSON - the fix stated below, with no threshold involved. The English buttons
> are therefore no longer reachable from `executeRound`. **Still open:** `MIN_STORY_CHARS` (40)
> against a truncated-but-parseable story, the first case below, which is a threshold
> judgement; and whether a stray-brace repair level is worth having, which retry rate on a
> real route would decide.

**What is true today.** `validateAndFixOutput` pads a short option list with `"D. Custom"`, and
`parseLLMOutput`'s level-4 fallback returns `["A. Continue", "B. Change topic", "C. Stay silent",
"D. Custom"]`. Both are English literals. So a Chinese or Korean player whose round fails to parse is
shown four English buttons.

**IT FIRES. Observed 2026-09-27**, round 24 of a zh run: a 126-character story cut off mid-sentence
(`Irene的最后一条消息停在那里——`) with options `["A. Continue","B. Change topic","C. Stay silent","D. Custom"]`.
Four English buttons in a Chinese game. So this is no longer hypothetical and should be fixed.

**And it exposes a second, worse defect beside it.** That round was **truncated**, and it was accepted:
`MIN_STORY_CHARS` is 40, so `hasUsableStory` passed a 126-character fragment and the round was never
retried. The `bad_response` machinery exists precisely to stop a truncated answer reaching the player —
CLAUDE.md says "a truncated response is unusable by construction" — and 40 characters is far below
anything this game produces (the observed minimum in 130 rounds is ~540, medians 750-1,140). **A
threshold set to catch an empty answer does not catch a cut-off one.**

**Why neither is fixed here.** Neither `parseLLMOutput` nor `validateAndFixOutput` knows the language:
they are called from `executeRound` (which does) and from `hasUsableStory` (a content probe inside the
client's retry path). And raising `MIN_STORY_CHARS` is a judgement about how short is too short, which
interacts with §2's undecided length band — set it to 300 and a deliberately terse round gets retried.

**What would settle the threshold.** The minimum story length across a run on a *healthy* model, which
is not what produced this one: the round that triggered it was served by `glm-5.1`, the weakest model on
the route and the one CLAUDE.md records as having run away to the output cap. Measure on a good model,
then set the floor well under that minimum but far above 40.

### It fired again on a healthy model, it was NOT truncated, and the threshold cannot fix it

**Observed 2026-09-29**, during v1.4.1 step 8's live release gate: `--world office --lang en
--identity report_to_cast --rounds 8`, round 7 of 8, on **`deepseek-flash`** — the best-behaved
provider this project has, not `glm-5.1`. The player would have been shown 500 characters of raw
JSON under the same four English buttons.

Two things separate it from the 2026-09-27 case above, and the second is the important one.

**It was not truncated.** `finish: "stop"` and 832 completion tokens, against a cap of 8192. The
model emitted a complete response and all four parse levels still failed on it. So the paragraph
above is incomplete: a healthy model produces this too, and "measure the floor on a good model"
would not have predicted it.

**And `MIN_STORY_CHARS` cannot fix this class at all.** `hasUsableStory` is the content probe that
decides whether `bad_response` retries a round, and it works by calling **`parseLLMOutput` and
measuring the result**. On a total parse failure that result is level 4's `text.substring(0, 500)`
— so the probe measures 500 characters and passes, for **any** response long enough to slice. The
probe consults the very parser whose failure produced the fallback, and cannot tell the fallback
from a real story:

```js
// mainAgent.js - the probe
const story = parseLLMOutput(content)?.story || "";
return story.trim().length >= MIN_STORY_CHARS;   // 40

// mainAgent.js - level 4, when every level has failed
story: text.substring(0, 500) || "The story continues...",
```

**500 >= 40 for every threshold anyone would set**, so raising it from 40 to 300 changes nothing
here — and the machinery that exists to stop unusable output reaching the player can never fire on
the one case where the output is least usable. That is a structural blindness, not a tuning gap,
and it is why this entry is no longer only about the English buttons.

**What the fix would be**, stated but NOT done: the probe has to know the parse *level*, not the
story *length* — `parseLLMOutput` already logs its level, so returning it is the small half.
`hasUsableStory` then rejects level 4 outright and `bad_response` retries as designed. That changes
the retry path for every player on every provider, which is not a thing to ship in the same breath
as a release that has not been deployed yet; it wants its own change and its own measurement.

**Frequency, measured, and it is not rare:** once in the 24 live rounds of the v1.4.1 gate (3 worlds
x 8), plus the 2026-09-27 occurrence. Call it low single-digit percent and do not sharpen that
number — it is two events.

**What the next occurrence will have that this one does not.** `playthrough.mjs` stored only the
*parsed* story, so on a total failure the evidence and the symptom were the same 500 bytes and the
flag could not be diagnosed at all — the identical gap CLAUDE.md records for delivered Kakao, one
field over. The harness now keeps the raw response body whenever the parse level is not `direct`
(`rawResponse`), guarded and mutation-verified. **Read that field before acting on this entry**: it
is still unknown *why* the response failed to parse, and this proposal should not be actioned on a
guess about it.

---

## 8. Unify how the two halves of the ledger label a round

**Written 2026-09-27, during v1.4.0 step 7.**

**What.** `buildHistoryLedger` writes collapsed entries as `R4: <summary>` and full entries as
`=== Round 4 ===\n<story>`. Two shapes for the same thing in one block.

**Why it might matter.** Nothing says the two are the same series, so a model has to infer it. A
short header before each group ("earlier rounds, one line each" / "recent rounds in full") would make
the structure explicit.

**Why it is not done.** There is no evidence of confusion — continuity in the sampled runs is good,
and the summaries reference earlier rounds correctly. Headers cost tokens in the cached block, and
changing the format costs every save in flight one full ledger cache miss. This is a tidiness
argument wearing a correctness costume until something shows the model mis-reading it.

**What would settle it.** A round where the model attributes an event to the wrong round number, or
treats the summary block as something other than earlier history. Worth watching for; not worth
looking for.

---

## 9. A hidden feeling basis, revealed after round 20

**Written 2026-10-20, from Yuhan's design doc (§五.2). Agreed for a version after v1.4.4.**

**What.** At setup each romanceable member draws a hidden reason she is drawn to the player. The
design doc's list:
- she really likes the player;
- each takes what she needs from the other;
- a passing impulse;
- she is using the relationship to work out her own orientation;
- a hidden motive, such as distracting herself or escaping another relationship.

The draw is never stated. From round 20 it shows through small details only.

**Why.** It is the main source of depth after the confession: two runs with the same affection
curve would read differently.

**Cost.**
- The draw must be seeded from setup fields (`backstorySeed`), because it lives in the cached
  prefix. A `Math.random()` here is the 26.7-point cache defect again.
- It needs a rule for "revealed only through detail". The model's habit is to say it outright.

**What would settle it.** Blind read: from round 20, can Yuhan tell which basis a run drew, from the
prose alone, more often than chance? Never would mean it is invisible. Always by round 21 would
mean it is announced rather than shown.

---

## 10. An intimate-moment opportunity every 4 rounds

**Written 2026-10-20, from Yuhan's design doc (§五.1 and §十.5). Agreed for a version after
v1.4.4.**

**What.** Every 4th round, the tail tells the model to offer the player one option that opens an
intimate moment. Its weight depends on the stage: at 陌生人 it might be sharing an umbrella, at
确认关系 something more. It is offered as an option, never forced into the prose.

**Why.** Pacing. Without it, a run can go long stretches with no closeness to choose.

**Cost.** A tail line on one round in four, so nothing cached. It interacts with P3 of
`docs/V144_PLAN.md` (stage-unlocked events) and with P8 (random events), so it waits until both
have been measured. Three changes at once would make each one unmeasurable.

**What would settle it.** Over 3 runs of 24 rounds, count the rounds with an intimate option,
with and without the rule, and Yuhan reads whether those options fit the stage.

---

## 11. The player posts, and replies to the cast's posts

**Written 2026-10-20, from Yuhan's design doc (§八). Deferred by her from v1.4.4: "no big new
features".**

**What.**
- A composer for the player's own Instagram post.
- Replies to a member's post.
- Free-text replies in KakaoTalk. §八 says the chat goes one line each, and the model never writes
  the player's line.

**Cost.** This is a new input surface and a new kind of round, not a prompt rule. It needs a
schema, a place in the ledger (a post is history), and a decision on whether a post costs a round.
`docs/V140_PLAN.md` §8 already sketches the KKT and IG composers.

**What would settle it.** Nothing measurable decides whether to build it; it is a feature. What
settles the design is whether a posted line visibly changes the next round. Test it with a
sentinel post, then read the round that follows.

---

## 12. Write `summary` in the player's language

**Written 2026-10-20, from Yuhan's question during v1.4.4. Deliberately NOT in v1.4.4.**

**DECIDED 2026-10-21 (Yuhan): do it in a later version** - the summary is generated and stored in
the playing language. Scheduled after v1.4.4 so it does not confound P7's blind read; the A/B
below is still how its effect is measured.

**MOVED TO v1.4.5 (renumbered v1.4.7 on 2026-12-18: two hotfixes took v1.4.5 and v1.4.6), 2026-10-22 (Yuhan), the same day it was proposed for v1.4.4.** v1.4.4 fixes
P7's opening instead (V144_PLAN *P7b*). Nobody has yet read rounds 10-25 and found a stiff
callback, so **step zero is a blind read of rounds 10-25 from the current build**: if the
callbacks read fine, this change is not needed. Both arms of the A/B below carry P7b's opening.
How it would be measured, so the answer means something:
- **Control = `dev` as it is; treatment = only this change.** Same model pinned and recorded
  (`deepseek-flash`), same world, identity and language (kpop_idol / zh / 练习生).
- **Free mode, or a seeded event draw.** `drawEvent` is unseeded, so in an event mode the two
  arms get different event rounds, which is noise the read would attribute to the summary.
- **25 rounds, 3 runs per arm**; the read covers **rounds 10-25 only**, where summaries are
  most of the ledger. Rounds 1-3 have no summary at all, which is why the P7 read cannot show it.
- **Blind, ask where:** mark a callback to an earlier round that reads as translated, and keep
  marking stiff openings, which answers whether P7's opening improves late in a game. Count
  offline whether a place or object keeps one word across its callbacks.
- Cost: about 150 live rounds and a long read; it gates the release like P7 did.

**What.** `summary` is "ONE English sentence, 100-150 characters" in every language. It is the
collapse target, so from round 4 on most of the history ledger is English summaries of Chinese
(or Korean) stories. The change: write it in the language of the story.

**Why it might help: the hypothesis.** When a round calls back to an earlier event, the model can
only see that event as an English sentence. The callback is then written by **translating** from
it. That is exactly the move that produces translationese, and it gets more frequent as the game
gets longer, because summaries become most of the ledger. Two concrete losses:
- the names and address forms the prose used (`涩琪`, `欧尼`) are lost; the summary says `Seulgi`;
- the place and object words the story chose are lost; the callback re-translates them, so the
  same rooftop or the same keepsake can come back under a different word.

**Why it might hurt.**
- **Model-written Chinese in the prompt is a style example** (*The translationese bug*, lesson 3).
  Up to 45 terse Chinese summaries would sit in the cached prefix. The risk is limited: the three
  full stories in the ledger are already model-written Chinese, and they are longer.
- **Cost, calculated rather than measured:** a zh summary carrying the same content is roughly
  50-70 characters, which is about 1.5x the tokens of a 125-character English sentence. It sits in
  the cached block, so the per-round cost is small, but it is permanent.

**What it touches.**
- Three schema lines in `mainAgent.js` (the `summary` example, its rule, and "summary is always in
  English"), and the length unit: "100-150 characters" is wrong for zh. See §2.
- The collapse fallback `text.substring(0,150)`, and the comment in `App.jsx#saveStoryEdit`.
- `analyze-prose.mjs` flags CJK in a summary as a defect, so that metric would have to be inverted.
- All six goldens move.
- No migration. An old save keeps its English summaries and gains in-language ones; nothing
  already cached changes.

**A middle option, if the cost matters.** Keep the summary in English, but quote the names, the
place and the one object **exactly as the story wrote them**: `Seulgi ("涩琪") left the 保温杯 on
the 天台 rail`. Callbacks get verbatim anchors and the rule text stays English. Test this only if
the full change wins and its cost shows.

**Why not in v1.4.4.** v1.4.4 already changes the address ladder, stage behaviour, events and the
prose register (P1-P3, P7), and P7 has a blind read of its own. A second register change in the
same release makes that read unattributable. One change at a time when the point is to measure.

**What would settle it.** A run of 25 rounds in each arm, with the same model pinned and recorded.
Then Yuhan reads it blind, **rounds 10-25 only**, because that is where summaries dominate the
ledger, with several runs per arm. Ask *where* a callback reads as translated, not *which arm* is
better. Also count whether a place or object keeps the same word across its callbacks.

## 13. Draw the random-event rounds in code, instead of asking the model for a rate

**Removed with P8 from v1.4.4 (2026-10-22); v1.4.7's §15 starts from the draw, at `2be2a65`.**

**Status: BUILT 2026-10-21, after a live A/B Yuhan asked for (`docs/V144_PLAN.md`, *P8 A/B*). Described at one in four, pressure ran 22/33; drawn, the model followed the draw 17/17 and wrote 2 events on 49 undrawn rounds. Kept below as the reasoning it was built on.**

**What P8 does.** The tail says `[Random Events] about one round in three` (romance) or `about
one round in two` (pressure, dramatic), and the model decides each round whether this is one.

**What was measured.** `deepseek-flash`, `kpop_idol` / zh, two checks (6 and 8 rounds per mode):
free **0/6**, romance **7/14** against ~5, pressure **11/14** against ~7. Under the target rate,
11 or more of 14 in pressure has a probability of about 0.03. The model overshoots, and pressure
most, possibly because that mode's own rule already asks for scrutiny incidents.

**The alternative.** Draw the event rounds in `executeRound`, before the call, at the mode's rate
(`Math.random()` is fine here: the tail is the always-miss message, so nothing cached depends on
it), and send `[Random Events] this round has one` or `this round has none`. P3 showed a tail
line is taken as a cue every time; here that is what is wanted, and the spacing would be random
rather than a clock.

**What it costs.** The model loses the judgement of *when* an event fits the story; a drawn round
may land in the middle of a confession. And a rate the player cannot see may not need to be exact.

**What would settle it.** ≥3 runs × 14 rounds per mode on the current build, the same model
pinned, counting event rounds. If romance and pressure both stay well above target, build the
draw and run the same count; then Yuhan reads a few event rounds from each arm for whether the
event fits the scene it lands in.

## 14. Name dance and singing in the trade's own words, and verbs the way Chinese uses them

**Widened 2026-10-22 by the P7b blind read (Yuhan).** The stiffness is not only dance and
singing. In 9 of 12 stories, both arms, she corrected a verb or a clipped line. Her corrections,
verbatim (her Chinese, recorded as evidence; any use in a prompt still goes through her):

- **A body movement described instead of named:** `把手掌摊在那里` → `向你伸出手`;
  `力道很稳，…几乎没有让你晃一下` → `稳稳把你扶起来/拉起来`; `脚还是滑了一下` → `还是脚下一滑`;
  `一寸一寸地看` → `仔细地看你/看你每一个动作`; also marked: `毛巾已经滑到脚边`, `进来的人换了一个`.
- **Dialogue that drops its verb or object:** `跟着我，往门口` → `跟着我，往门口走`;
  `别空着跳` → `别空着肚子跳`; `这两天先别跳那个转体` → `这两天先别做那个转体动作`; `松掉` → `放松`;
  `刚才是你第二次差点摔了` → `你刚才差点摔第二次/你刚才差点又摔一次`; also marked: `不跳，只看`.
- **An abstraction where a plain verb would do:** `好像刚才那两步根本没有发生过` → `好像刚才没向你走那两步`;
  `那笑里有种很单纯的、替人高兴的意思` → `笑得很单纯，替你们高兴`; `把音乐重新放开——这就是过了` →
  `继续放音乐—这遍过了`; also marked: `那半秒被她自己抓住了`.

Source: `test/.out/p7b-blind/ratings/ratings/S*.json`, `note` and `stiffText`. Baseline for the
v1.4.7 measurement: 9 of 12 stories with at least one such mark (P7b live set, rounds 2-3). The
original dance-and-singing write-up follows.


**Moved to v1.4.5, 2026-10-22 (Yuhan); now v1.4.7.** Older than P7 (3 of the 4 stories it was seen in were the pre-P7 control), so it does not hold v1.4.4 back. Measured alone, never in the same run as §12.

**Status: proposed 2026-10-21, from the P7 blind read. Not built: the fix needs either Chinese
example words in a rule (Yuhan writes or reviews those) or an English rule nobody has tested.**

**What was seen.** In the P7 blind read, 4 of 12 stories (three of them the pre-P7 control, so
not caused by P7) had a dance or singing move described in body mechanics, where a dancer or
singer would use one plain word: `踩错的那段` and `先踩脚` (twice, in two different runs), `先看镜子，再动`
(→ 跳), `拉长音` (→ 练习长音/唱长音), `从后面托过去`, `没成形的动作`, `肩膀沉下去又起来`. Yuhan marked each one.
The kpop_idol trainee identity puts a practice room in almost every round, so this recurs.

**The options.**
- **An English rule in the register's `style`:** "name a dance or vocal move the way the people
  who practise it would, in one ordinary word; never as a description of what the body does."
  No Chinese is authored. Untested: an abstract English rule about Chinese is the shape that
  failed in v1.4.3 (lesson 4 of the translationese bug).
- **A few words of the trade in the kpop_idol world's zh text, written by Yuhan**, e.g. what the
  model should say instead of `踩`/`动`. Stronger, per lesson 3 (in-language text in the prompt
  teaches the register), and it is her text by the zh-review rule.

**What would settle it.** The P7 live set (`deepseek-flash`, kpop_idol / zh / 练习生, 3 runs × 3
rounds per arm), then a blind read where she marks only trade-word errors, counted per story.
Today's baseline is 4 of 12 stories.

## 15. Random events as a short passage of story (v1.4.7)

**Status: decided for v1.4.5 by Yuhan, 2026-10-22 (renumbered v1.4.7 on 2026-12-18: two hotfixes took v1.4.5 and v1.4.6). P8 built random events for v1.4.4 and was
removed before release; this is its redesign.**

**What P8 did, and why it came out.** `executeRound` drew one round in three (romance,
pressure, dramatic) and the model wrote the event into the story and named it in a one-sentence
`event` field, shown under a heading after the story. Yuhan: a one-line statement does not read
well. The code is at `2be2a65`; `docs/V144_PLAN.md` *P8* and *P8 A/B* hold its measurements
(described rate overshot, 22/33 in pressure; drawn, followed 17/17).

**What she wants.** The event told like story text, shorter than a round: about **1/2 to 2/3 of a
round's story length** (the story is 350-450 words, so roughly 175-300), not a one-line notice.

**Open design questions, to settle in the plan before code:**
- Where the passage sits: a separate field shown after the round's story under the heading, or a
  longer story on an event round. A separate field keeps the round's own length rule intact and
  lets the screen mark it; a longer story keeps one voice.
- Whether the passage enters the ledger: it is story, so it probably should, with the heading
  kept out (P8 found the model copies a heading it sees in its history).
- Output cost: an event round writes 50-65% more prose. Measure tokens and latency per event
  round, since the median round is 6.3s on DeepSeek Official.
- Keep from P8: the draw in code (§13), no example events (P3's lesson), an event happens TO the
  scene and is never a member's own gesture (P8 live still had about 2 of 10 gestures).

**What would settle it.** Build it, then `deepseek-flash`, kpop_idol / zh, 3 runs × 14 rounds
in each event mode. Count drawn rounds against written passages and passage length against the
1/2-2/3 band, and log tokens and latency on event rounds. Then Yuhan blind-reads a set of event
passages: 自然 / 一般 / 翻译腔, and whether the event fits the moment it lands in (P8's open
question: a drawn event mid-confession).
