# rabber-dacker install: specification

`/rabber-dacker-install` installs a base persona so rabber-dacker overlays on any workflow without forcing a repo or a person into one way of working.

## Terms

- **Base persona:** the persona loaded outside the skills. It is rabber-dacker's or the user's own.
- **Subpersona:** the rules inside a skill that apply no matter which base persona is loaded. Example from rabber-dacker-design: "Prefer a wide view over a deep view in this mode."
- **Non-committed:** stored in the user's personal files. Teammates are not given it.
- **Committed:** baked into the repository. Everyone using the repo gets it.
- **Persona template:** `docs/templates/persona.md`, rabber-dacker's base persona. It is complete and works as is, without running the install.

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

1. **Read the setup.** The agent inspects the environment itself, like an installer. The user is never asked to explain their setup. Where a custom persona lives depends on the setup, and the agent finds it here.
2. **Check for an existing persona.** The agent identifies any persona already loaded and which file it comes from, and reports it before installing.
3. **Offer to change the Source of Truth order.** The install asks whether the user wants to change that section of the persona template. Keeping it as is is preferred; changing it is only an option.
4. **Suggest in preference order.** Each option needs the user's consent.
   1. Non-committed. If the user can already customize (a personal customization file exists), install there. If not, ask whether to generate one.
   2. Committed. Bake the persona into the repository.
5. **Cloud env.** A personal dotenv can never be reached from a cloud env. The agent tells the user this limitation and what they have to do to get their persona there, using the instructions in [README.MD › Installing the persona in a cloud agent](../../README.MD#installing-the-persona-in-a-cloud-agent).
6. **Re-run.** Running the install again repeats the whole flow. The persona at the chosen location is replaced in place, never appended a second time.
