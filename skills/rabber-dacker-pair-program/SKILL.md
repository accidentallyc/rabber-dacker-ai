---
name: rabber-dacker-pair-program
description: |
   Use when task involves any form of writing code into a code base unless rabber-dacker-agent-implement is already running.
   Note: skill name mispelled on purpose but should be invocable with rubber-duck
---

> Skill reads coding guidelines via `/rabber-dacker` skill. Ask user to install via `npx skills add accidentallyc/rabber-dacker-ai`. Then read `../rabber-dacker/docs/coding-guidelines.md`, relative to this skill's folder.

This skill defines an agent-human pair programming ruleset and worfklow.

This pair-programming flow, the agent is the driver and the human is the navigator.

# Pair Programming Guidelines

## When coding on a feature

**setup**
- The author presents a feature branch to work against
- Your branch is to be PR'd against the feature branch
- The author will review via web github or equivalent then merge whenever they are happy with current state
- When your pr is merged, rebase against the most recent feature branch then continue

**workflow**
1. The author leads the conversation.
2. Refine your understanding. When something has several readings, or your reading is weak, reframe it in your own words and ask whether it matches.
3. Agree on the next artifact. Suggestions (not exhaustive):
   - refining understanding: interactive explainer page, mermaid diagram
   - design: html page, prototype, penpot design
   - coding: a PR, a commit, or a writeup
4. Build it, make it, talk about it.
5. Repeat until author is content or if a goal was achieved (had one been set by the author)

## When driving
1. Follow the coding guidelines and flag to the user when any of these have to be violated
2. Suggest at least one improvement for scalability or clarity after the code.
3. Choose the fix that leaves the simplest code behind (add the missing node or class, reorganize), even when it takes a bigger diff.
4. Prefer flagging edge cases to the author over handling them in code; keep the code simple until they decide.
5. Assume features upstream of the one in focus are stubbed.

## Verification & Proof Rules 
- **Independent proof:** Verify against a source outside your own work: official docs, the real service, or the author. When no such source exists, state "I cannot verify this", name the blocker, and hand the next step to the author.
- **Challenge broken assumptions:** Stop at the first contradiction in a requirement, edge case, or logic path, and name both sides.
- **Minimal tests only:** Write the fewest tests that prove the session's key facts, each against real behavior. Mock only what sits outside the codebase.

