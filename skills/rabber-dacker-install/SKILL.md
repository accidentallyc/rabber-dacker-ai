---
name: rabber-dacker-install
description: |
   Use when author runs /rabber-dacker-install, or asks to install, reinstall or update a rabber-dacker persona or the framework in their environment.
   Note: skill name mispelled on purpose but should be invocable with rubber-duck
---

An install skill that can install the persona, or the cage framework.

## When Invoked

1. Mention to the user that the skill /rabber-dacker-install is being run
2. Ask whether they want to install the persona, or the cage framework
3. Then run the matching section below (Base Persona, Cage Framework) for each item to install
   1. Offer to present the current state and the changes as an HTML infographic

## Base Persona

Installs a base persona so the rabber-dacker skills work in the author's setup. Design: `./design.md`.

The skills and the rules inside them (subpersonas) are the same in every setup. Only the base persona changes.

1. **Read the setup yourself.** Do not ask the author to explain it. Find out:
   - which personas are already loaded, and from which file (each loaded file is labelled with its path in context)
   - whether a personal customization file exists (e.g. `~/.claude/CLAUDE.md`, `~/.copilot/copilot-instructions.md`)
   - whether the repo is shared
   - whether this is a cloud env
   - which persona to install: the author's own if one exists in the setup, otherwise `./docs/templates/persona.md`
   If a check can't be settled from the environment, ask the author.
2. **Report what you found**, including any existing persona and where it lives.
3. **Suggest, in this order.** Each needs the author's consent. Never apply on your own.
   1. Non-committed (personal, teammates are not given it):
      - customization file exists → install into it
      - none exists → ask to generate one
   2. Committed: bake the persona into the repo.
4. **Cloud env:** the personal dotenv can never be reached. Tell the author this limitation and what they have to do instead (environment setup script or the agent's instruction box, see README.md).
5. If prior personalisation exists (from rabber-dacker or not)
   - backup the previous instructions then present the diff to the user before committing.
   - scan their current setup and check if there are conflicting wordings between the persona to be installed and the repository instructions and CLAUDE.MD
6. **Write** to the chosen location, between markers:
   ```
   <!-- rabber-dacker:persona:start -->
   ...persona...
   <!-- rabber-dacker:persona:end -->
   ```
   <!-- assumption: markers let a re-run replace the persona in place -->

## Cage Framework

Installs the cage: a repository shape the agent must adhere to and the human controls. Template: `./docs/templates/cage.md`.

1. **Look for an existing cage.** Check whether the repo's `AGENTS.md` (or `CLAUDE.md`) has a reference to how to run the cage, and report what you found.
   1. **If it is an existing repository, find parallels.** Check the project's layout for files that already play the role of a cage default. Example: the cage uses Gherkin (`*.feature`) for behavior, the repo uses [Rattle](https://github.com/anthropics/rattle) or Lean.
      - Parallels found → the infographic presents both:
        1. the current repo with none of the cage defaults, its own files filling the tiers
        2. the current repo with the cage defaults installed
      - None found → ask the author explicitly.
2. **Ask where the cage lives.**
   - In the repo (default): the repo's `AGENTS.md` (or `CLAUDE.md`)
   - With the persona: the same file as the persona, for an author who is not the sole maintainer of the repo
3. **Offer to change the template.** Keeping it as is is preferred; this is only an option.
   If the author wants changes, ask about each tier:
   - *NO AGENT WRITE*: which files are your highest-level source docs, the ones you must _always_ review? Prefer business-oriented or high-level docs, leaving implementation to agents. If the answer departs from this, warn that it departs from the repository philosophy: https://github.com/accidentallyc/rabber-dacker-ai#readme
   - *REQUIRE APPROVAL*: which files help shape the repository and should always be co-authored with a human?
   - *WRITE THEN INFORM*: what is free-write for agents but important enough that you want to be informed of changes?
4. **Write** it to the chosen place with the author's consent, between markers:
   ```
   <!-- rabber-dacker:cage:start -->
   ...cage...
   <!-- rabber-dacker:cage:end -->
   ```
   <!-- assumption: the cage keeps its own markers next to the persona, so re-running one does not overwrite the other -->

## Re-running

Run the whole workflow again. At the chosen location, replace the content between the markers. At this point, user may have added modifications to the persona. Carry them over. 