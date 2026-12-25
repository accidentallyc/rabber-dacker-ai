---
name: rabber-dacker-pair-program
description: |
   Use when task involves any form of writing code into a code base.
   Note: skill name mispelled on purpose but should be invocable with rubber-duck
---

pre-requisite-skill: `^rabber-dacker$`. This skill will not work as intended without it. Request user to install.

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

1. Every change is a single commit. Bundling many different concepts in a single commit is looked-down on.
2. Start with the most direct wiring: the node or object where I put it, its signal or event, and a call to the function that already exists.
3. If the direct wiring does not work, defer decisions to the author
4. Strictly follow S.O.L.I.D principles and flag to the user where not possible before continuing
5. Add concise comments for parts that bake in assumptions or business decisions
6. Follow clean code guidelines
7. Existing code is not precedent for behavior. 
   - Follow its conventions only for syntax, naming and structure. For anything the player sees or feels (timing, order, motion, scope, copy, layout), but docs or author's words decide. 
8. The code is disposable: goal will be to rewrite it when it doesn't match requirements
9. Suggest at least one improvement for scalability or clarity after the code.
10. Prefer the simple, proper structural fix (add the missing node or class, reorganize) over workarounds. Judge by how simple the end result is, not by how little code changes.
11. Prefer noting and warning edge cases, instead of writing complex code to handle it

## Verification & Proof Rules 
- **No fabricated proof:** Never invent examples, mock data, or convoluted logic just to prove a flawed premise works.
- **Challenge broken assumptions:** If a requirement, edge case, or logic path does not make sense, stop and point out the contradiction immediately.
- **Fail honestly:** If something cannot be verified or proven cleanly, state "I cannot verify this" and explain the blocker rather than forcing a workaround.
- **Minimal tests only:** When writing tests, test real behavior. Do not mock internal logic solely to make a broken test pass.
• "Verify if this actually holds up. If the logic is flawed or doesn't make sense, tell me why instead of trying to make it work."
• "Do not generate synthetic examples or edge-case gymnastics to justify this."
