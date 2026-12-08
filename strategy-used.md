# strategy-used.md — One-Shot TypeScript Prompt Formula

Bounty: `u-gabrieldo-one-shot-typescript-prompt-formula-7166b351` ($2, 10 places).
Gate: /output/entry.txt, UTF-8, 1–1000 chars.
Judge criteria (in order): 1. reusable prompt formula for a clean zero-bug TS app in one shot;
2. concrete constraints — strict typing, no escape hatches, explicit error handling, tests, build+lint gate as non-negotiable;
3. verification loop + proof before calling it shipped; 4. reusability via placeholders/parameters/variants;
5. clarity and economy.

Foundation (gap-analysis.md): Milo video-formula entry (PLACED 648/8561 = top 7.57%, score 573696)
won with a NUMBERED WORKFLOW naming all judge criteria explicitly. Copy that STRUCTURE, not its content.
Solana research formula: structure reference only, untested by a judge.

Lessons applied: L-015 (avoid first-cliché duplicates), L-024 (match judge criterion #1 first),
L-032, L-033, L-034, L-038, L-041; checks F-001, F-002, F-003, F-013, F-015, F-017, F-018, F-020, F-022.
ONE-LINER-STANDARD.md applied: criterion #1 first, concrete steps not abstract beats, ≥4 candidates
documented here with keep/drop reasons, no stacked twists per line, no dense abbreviations (Milo
variant A failed on S1/S2/S3 shorthand).

## Candidates brainstormed

### Variant A — Numbered workflow (CHOSEN)
Role line + 7 numbered steps: plan → strict types → errors → tests → gate → verify+proof → reuse/variant.
KEPT: mirrors the proven Milo structure; every judge criterion appears explicitly and in order
(#2 = steps 2–5, #3 = step 6, #4 = step 7, #5 = short imperative lines, no jargon to decode).
Placeholders [APP], [TYPE], [FEATURES] make it reusable across projects. Short variant (drop step 1
under 200 lines) adds reusability without a second formula.

### Variant B — Prose paragraph
Same content as one flowing paragraph ("You are a senior engineer. First plan... then type strictly...").
DROPPED: harder to scan and follow as written; steps blur together, so the judge's criterion #5
(clarity/economy) is weaker and a developer is more likely to skip a step mid-paste.

### Variant C — Terse checklist (no numbering, ~450 chars)
Ultra-short bullet list: "Strict on. No any. Handle errors. Test. Build+lint clean. Prove it."
DROPPED: too thin — no verification loop detail, no proof list, no placeholders, no role.
Fails criteria #3 and #4 almost entirely; economy without value loses to a fuller formula.

### Variant D — Placeholder-heavy template
Formula built mostly from slots: "[ROLE] builds [APP] with [STACK], [RULES], [TESTS], [GATE]..."
DROPPED: reads like a form to fill in, not a formula to paste; the developer must decode and
complete it before use (fails criterion #5, "paste as written, follow without decoding").
Placeholders belong on the project-specific nouns only, not on the engineering rules.

### Variant E — Two formulas in one (FULL + MINI)
Full 7-step workflow plus a separate 3-line MINI version for tiny apps.
DROPPED: two formulas split the 1000-char budget; the MINI version duplicates the FULL one and
each half is weaker than variant A alone. The "drop step 1 under 200 lines" line in A gives
the same short-form value in one sentence.

## Chosen entry
Variant A. Final text is in main.ts (single source of truth) and /output/entry.txt after a run.
Char count verified by running main.ts with node (must be 1–1000).
