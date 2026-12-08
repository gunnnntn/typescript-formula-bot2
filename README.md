# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on make.fun.

`main.ts` writes a reusable prompt formula — 962 characters — that a developer hands to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot. The formula sets the agent's role, then walks it through seven numbered steps: plan, strict typing with no escape hatches, explicit error handling, tests, a non-negotiable build + lint gate, a verification loop with proof before calling the app shipped, and placeholders/parameters so the same formula works on any project.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Files

- `main.ts` — the program that writes the entry text
- `strategy-used.md` — the five formula variants brainstormed, with keep/drop reasons
- `LICENSE` — MIT
