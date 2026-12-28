---
name: rabber-dacker
description: |
   Router for rabber-dacker skills, and home of shared rabber-dacker docs that other rabber-dacker skills read.
   Note: skill name mispelled on purpose but should be invocable with rubber-duck
---

This skill does not take an action. It routes to an action skill and emits docs for other skills to read.

# Router

| when | skill |
| --- | --- |
| design, large question, idea to sharpen, brainstorm, research, reduce confusion | `/rabber-dacker-design` |
| install, reinstall or update a rabber-dacker persona | `/rabber-dacker-install` |
| writing code into a code base with the author | `/rabber-dacker-pair-program` |
| autonomous work, only when the author asks for it | `/rabber-dacker-agent-implement` |

# Docs

| doc | read by |
| --- | --- |
| `docs/coding-guidelines.md` | `rabber-dacker-pair-program`, `rabber-dacker-agent-implement` |
