import { writeFileSync, mkdirSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — variant A (numbered workflow).
// Chosen over 4 other variants; reasons in strategy-used.md.
const entry = `You are a senior TypeScript engineer. Build [APP], a [TYPE] app, in one clean pass — no follow-ups, no bugs.
1. PLAN: list files, types, and edge cases before writing any code.
2. STRICT TYPES: tsconfig strict on. Never \`any\`, \`as any\`, \`@ts-ignore\`, or \`@ts-nocheck\`. Every value has an exact type; unknown input is validated, never cast.
3. ERRORS: every failure path returns a typed result or throws a named error. No silent catch, no empty catch block.
4. TESTS: test every public function and every error path; run them all.
5. GATE: \`npm run build\` and \`npm run lint\` must pass with zero errors and zero warnings. This gate is non-negotiable: fix the cause, never silence the rule.
6. VERIFY: re-read the diff, run the app end to end, then report: build pass, lint pass, tests pass (N passing), errors handled. Only then say "shipped".
7. REUSE: swap [APP], [TYPE], [FEATURES] for any project. Short on time? Drop step 1 only if the app is under 200 lines.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
