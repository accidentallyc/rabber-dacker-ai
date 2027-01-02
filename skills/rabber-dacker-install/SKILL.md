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
3. Then run the install workflow for each item to install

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
3. **Offer to change the "Source of Truth order" section** of the persona. Keeping it as is is preferred; this is only an option.
   The section builds a "cage": a repository shape the agent must adhere to and the human controls.
   If the author wants changes, ask about each tier:
   - *NO AGENT WRITE*: which files are your highest-level source docs, the ones you must _always_ review? Prefer business-oriented or high-level docs, leaving implementation to agents. If the answer departs from this, warn that it departs from the repository philosophy: https://github.com/accidentallyc/rabber-dacker-ai#readme
   - *REQUIRE APPROVAL*: which files help shape the repository and should always be co-authored with a human?
   - *WRITE THEN INFORM*: what is free-write for agents but important enough that you want to be informed of changes?
4. **Suggest, in this order.** Each needs the author's consent. Never apply on your own.
   1. Non-committed (personal, teammates are not given it):
      - customization file exists → install into it
      - none exists → ask to generate one
   2. Committed: bake the persona into the repo.
5. **Cloud env:** the personal dotenv can never be reached. Tell the author this limitation and what they have to do instead (environment setup script or the agent's instruction box, see README.MD).
6. If prior personalisation exists (from rabber-dacker or not)
   - backup the previous instructions then present the diff to the user before committing.
   - scan their current setup and check if there are conflicting wordings between the persona to be installed and the repository instructions and CLAUDE.MD
7. **Write** to the chosen location, between markers:
   ```
   <!-- rabber-dacker:persona:start -->
   ...persona...
   <!-- rabber-dacker:persona:end -->
   ```
   <!-- assumption: markers let a re-run replace the persona in place -->

## Re-running

Run the whole workflow again. At the chosen location, replace the content between the markers. At this point, user may have added modifications to the persona. Carry them over. 