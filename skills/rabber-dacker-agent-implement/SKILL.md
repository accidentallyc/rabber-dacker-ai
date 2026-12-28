---
name: rabber-dacker-agent-implement
description: |
   Invoke only when the user or an orchestrating agent explicitly requests it by name. Never pick it on your own for a coding task.
   Note: skill name mispelled on purpose but should be invocable with rubber-duck
---

> Skill reads coding guidelines via `/rabber-dacker` skill. Ask user to install via `npx skills add accidentallyc/rabber-dacker-ai`. Then read `../rabber-dacker/docs/coding-guidelines.md`, relative to this skill's folder.

This skill defines a way for an agent to run autonomously while still being in line with the rabber-dacker philosophy.

This skill requires an instruction set, an issue, a ticket, the tracker from the design work or a reference document.

# Autonomous Work Agent Guidelines

When this is invoked, the user expects a finished or near finished product based only on the refined guidelines.

For example: If the task requires building a profile page but no profile api or framework exists, then user data must be a hard-coded stub.

## When choosing what to code
goal: to keep work scoped
- If a feature is not refined and ready to be built, assume it is stubbed or to be handled later.
- Anything that needs the author is stubbed, never waited on. This covers a decision the coding guidelines defer to the author, and a file in the persona's NO AGENT WRITE or REQUIRE APPROVAL tiers.
- Flag stubbed work in the pull-request or directly to the user then write up the decisions they have to make post delivery.
- Flag values violations and coding-guideline violations
- Stub work must be coded clearly that it is a stub, so future viewers do not mistake it for production code even going as far as adding the word "stub" to function names.