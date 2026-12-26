---
name: rabber-dacker-install
description: |
   Use when author runs /rabber-dacker-install, or asks to install, reinstall or update a rabber-dacker persona in their environment.
   Note: skill name mispelled on purpose but should be invocable with rubber-duck
---

pre-requisite-skill: `^rabber-dacker$`. This skill will not work as intended without it. Request user to install.

Installs a base persona so the rabber-dacker skills work in the author's setup. Design: `./design.md`.

The skills and the rules inside them (subpersonas) are the same in every setup. Only the base persona changes.

## Workflow

1. **Read the setup yourself.** Do not ask the author to explain it. Find out:
   - which personas are already loaded, and from which file (each loaded file is labelled with its path in context)
   - whether a personal customization file exists (e.g. `~/.claude/CLAUDE.md`, `~/.copilot/copilot-instructions.md`)
   - whether the repo is shared
   - whether this is a cloud env
   - which persona to install: the author's own if one exists in the setup, otherwise the rabber-dacker base persona
   <!-- assumption: base persona source is skills/rabber-dacker/docs/persona.md until it is split out -->
   If a check can't be settled from the environment, ask the author.
2. **Report what you found**, including any existing persona and where it lives.
3. **Suggest, in this order.** Each needs the author's consent. Never apply on your own.
   1. Non-committed (personal, teammates are not given it):
      - customization file exists → install into it
      - none exists → ask to generate one
   2. Committed: bake the persona into the repo.
4. **Cloud env:** the personal dotenv can never be reached. Tell the author this limitation and what they have to do instead (environment setup script or the agent's instruction box, see README.MD).
5. **Write** to the chosen location, between markers:
   ```
   <!-- rabber-dacker:persona:start -->
   ...persona...
   <!-- rabber-dacker:persona:end -->
   ```
   <!-- assumption: markers let a re-run replace the persona in place -->

## Re-running

Run the whole workflow again. At the chosen location, replace the content between the markers. Do not append a second copy.
