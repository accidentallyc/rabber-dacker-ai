# CONTEXT

This branch (`gh-pages`) is the GitHub Pages site for rabber-dacker-ai. It is an orphan branch and shares no history with `master`.

The site explains what the repo is for: why it exists and who it is for. It is not a full manual. Detailed setup stays in the README.

## Files

| file         | what                                                                                 |
| ------------ | ------------------------------------------------------------------------------------ |
| `index.html` | Landing page. Its words come from `README.MD` on `master`                            |
| `cage.html`  | Interactive infographic of the Source of Truth order (the "cage")                    |
| `pair-program.html` | Step-through pretend session showing how pair programming works                |
| `site.css`   | Shared theme (colours, body, `.kicker`) and the menu styles                          |
| `CONTEXT.MD` | This file                                                                            |

There is no build step and no Jekyll theme. Every page is plain HTML. The site is hand-made on purpose.

## Where the words come from

| page section                  | source on `master`                                                           |
| ----------------------------- | ---------------------------------------------------------------------------- |
| header quote                  | `README.MD` quote block ("keep my brain wrinkly")                            |
| status tag                    | `README.MD` *Status*                                                         |
| the spiel (3 cards)           | `README.MD` "spiel" bullets                                                  |
| use this when + You / duck    | `README.MD` "use this when" bullets                                          |
| design philosophy             | `README.MD` "Design Philosophy"                                              |
| what is this + skill cards    | `README.MD` "What is this exactly?" table, names checked against `skills/*/SKILL.md` `name:` |
| installation                  | `README.MD` "Installation" (first command and the install skill only)        |
| `cage.html` tiers             | "Source of Truth order" in `skills/rabber-dacker-install/docs/templates/persona.md` |
| `pair-program.html` steps and rules | "When coding on a feature", "When driving" and "Verification & Proof Rules" in `skills/rabber-dacker-pair-program/SKILL.md`. The scenario (checkout tax) is made up |

`master` is the source of truth. If the page and `master` disagree, `master` wins.

## How to update

1. Read `README.MD` and the files above on `master`. Run `git show master:README.MD`, which works without leaving this branch.
2. Compare each source with its page section.
3. Change only the sections that drifted.
4. Make a branch off `gh-pages` and open a PR into `gh-pages`. Make one commit per change.
5. In the PR, list which README changes caused which page changes.

## Writing rules

- Write every sentence so it reads on its own. README bullets lean on their parent bullet ("It can atrophy your skills"). On the page, name the subject ("Coding with AI can atrophy your skills").
- Keep the author's meaning and words where you can. Rewrite only to make a sentence stand alone.
- Keep the focus on intent. Long install steps link to the README instead of being copied.
- If something in the README is unclear, or contradicts the code (for example a skill name that does not match its folder), flag it to the author instead of guessing. Fix it on `master` first, then update the page.

## Look and structure rules

- `site.css` is the theme for every page. Use its colours (`--ink`, `--paper`, `--t1`..`--t4`, `--mute`, `--wrinkle`) and do not add new ones without asking.
- A new page links `site.css` and uses its fonts, colours and `.kicker` style, so every page looks like one site.
- Put a rule in `site.css` only if every page uses it. Page-only rules stay in that page's `<style>`.
- Every page has the same `<nav class="menu">` markup. Mark the current page with `aria-current="page"`. When you add a page, add its link to the menu on every page.
- Link to pages by file name (`index.html`, `cage.html`, `pair-program.html`), not `./`, so the pages also work when opened straight from disk.
- Every page is its own HTML file with its own content, and links load a new page. Do not turn the site into a single-page app. Pages may share `site.css` and `lib.js`. Do not load scripts, fonts or frameworks from other sites.
