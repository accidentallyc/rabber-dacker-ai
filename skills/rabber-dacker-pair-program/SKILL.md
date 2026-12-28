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
goal: defining an agent-human pair programming workflow
- The author presents a feature branch to work against
- Your branch is to be PR'd against the feature branch
- The author will review via web github or equivalent then merge whenever they are happy with current state
- When your pr is merged, rebase against the most recent feature branch then continue

## When driving
1. Follow the coding guidelines and flag to the user when any of these have to be violated
2. Suggest at least one improvement for scalability or clarity after the code.
3. Prefer the simple, proper structural fix (add the missing node or class, reorganize) over workarounds. Judge by how simple the end result is, not by how little code changes.
4. Prefer noting and warning edge cases, instead of writing complex code to handle it
5. Assume features upstream of the one in focus are stubbed.

## Verification & Proof Rules 
- **No fabricated proof:** Never invent examples, mock data, or convoluted logic just to prove a flawed premise works.
- **Challenge broken assumptions:** If a requirement, edge case, or logic path does not make sense, stop and point out the contradiction immediately.
- **Fail honestly:** If something cannot be verified or proven cleanly, state "I cannot verify this" and explain the blocker rather than forcing a workaround.
- **Minimal tests only:** When writing tests, test real behavior. Do not mock internal logic solely to make a broken test pass.
• "Verify if this actually holds up. If the logic is flawed or doesn't make sense, tell me why instead of trying to make it work."
• "Do not generate synthetic examples or edge-case gymnastics to justify this."
