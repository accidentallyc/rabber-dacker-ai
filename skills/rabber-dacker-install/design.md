# rabber-dacker install: specification

`/rabber-dacker-install` installs a base persona, or the cage framework, so rabber-dacker overlays on any workflow without forcing a repo or a person into one way of working.

## Terms

- **Base persona:** the persona loaded outside the skills. It is rabber-dacker's or the user's own.
- **Subpersona:** the rules inside a skill that apply no matter which base persona is loaded. Example from rabber-dacker-design: "Prefer a wide view over a deep view in this mode."
- **Non-committed:** stored in the user's personal files. Teammates are not given it.
- **Committed:** baked into the repository. Everyone using the repo gets it.
- **Persona template:** `docs/templates/persona.md`, rabber-dacker's base persona. It is complete and works as is, without running the install.
- **Cage:** a repository shape the agent must adhere to and the human controls.
- **Cage template:** `docs/templates/cage.md`, the Source of Truth order.

## Invariants

- The skills and their subpersonas behave the same in every setup. Only the base persona changes.
- The user does not need to figure out what exists for them. The install works out of the box.
- The agent suggests. The user decides. Nothing is written without the user's consent.

## Supported scenarios

| ID | Scenario      | Outcome                                                                  |
| -- | ------------- | ------------------------------------------------------------------------ |
| S1 | Team repo     | The user's persona works when they load it. Others are not forced.       |
| S2 | Cloud sandbox | The user's persona loads without access to their `~/.claude/CLAUDE.md`. |
| S3 | Repo persona  | The persona is the repository's persona, if the user wants it.           |

## Behaviour

The install asks whether to install the persona or the cage framework, then runs the steps for each chosen item. For each, it offers to present the current state and the changes as an HTML infographic.

### Base persona

1. **Read the setup.** The agent inspects the environment itself, like an installer. The user is never asked to explain their setup. Where a custom persona lives depends on the setup, and the agent finds it here.
2. **Check for an existing persona.** The agent identifies any persona already loaded and which file it comes from, and reports it before installing.
3. **Suggest in preference order.** Each option needs the user's consent.
   1. Non-committed. If the user can already customize (a personal customization file exists), install there. If not, ask whether to generate one.
   2. Committed. Bake the persona into the repository.
4. **Cloud env.** A personal dotenv can never be reached from a cloud env. The agent tells the user this limitation and what they have to do to get their persona there, using the instructions in [README.md › Installing the persona in a cloud agent](../../README.md#installing-the-persona-in-a-cloud-agent).
5. **Re-run.** Running the install again repeats the whole flow. The persona at the chosen location is replaced in place, never appended a second time.

### Cage framework

1. **Look for an existing cage.** The agent checks whether the repo's `AGENTS.md` (or `CLAUDE.md`) has a reference to how to run the cage, and reports it.
   1. **Find parallels in an existing repository.** The agent checks the project's layout for files that already play the role of a cage default. The infographic then compares the repo with none of the cage defaults against the repo with them installed. If there are no parallels, the agent asks the user explicitly.
2. **Ask where the cage lives.** The default is the repo's `AGENTS.md` (or `CLAUDE.md`). A user who is not the sole maintainer can keep it with their persona instead.
3. **Offer to change the cage template.** Keeping it as is is preferred; changing it is only an option.
4. **Write.** With the user's consent, the cage goes into the chosen place between `rabber-dacker:cage` markers.
