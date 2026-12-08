# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Junior-Coding-ID/one-sentence-that-fixes-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Junior-Coding-ID/one-sentence-that-fixes-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Bounty: https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b

One system-prompt line for AI coding agents that closes the broken
verification loop — the agent that declares work done without ever
running the checks for its own diff:

> Never claim done until you run tests and checks for your diff after your final edit and see them pass without weakening or skipping any, or state what could not run.

## Run

```sh
node main.ts
```

The program prints exactly one line — the sentence — to stdout, and
writes the same line to `/output/entry.txt` when the `/output` directory
exists (in the make.fun grader sandbox). It validates the sentence
against the gate first: 1–200 characters, not only whitespace.
