
# Rabber Dacker AI

*Status*: WIP

> <br/>
> I want to keep my <b>brain <i style="color:darkmagenta">wrinkly</i></b>
> <br /><br />
> So i do <ins>average level vibes</ins>, and 
> <br/>&nbsp;&nbsp;&nbsp;&nbsp; get above <ins>average level returns</ins>
> <br/>&nbsp;

<br /><ins>spiel</ins>

- Coding with AI is very similar to doom scrolling
- It can atrophy your skills, and smoothen your brain
- You need [the friction to really learn](https://www.youtube.com/watch?v=nIABz0Z4IRA) and understand the work

<br /><ins>use this when</ins>

- You want to keep working with AI
  - but are afraid of getting a peanut butter brain
  - don't like the way AI leads conversations
- You want to always lead and be the navigator while the agent stays as the driver, the rubber duck and the code-monkey

## What is this exactly?

It is a my biased philosophy implemeented in collection of skills, scripts and workflows.

| skill                      |                                                        |
| -------------------------- | ------------------------------------------------------ |
| rabber-dacker-design       | Designing but with a rubber duck                       |
| rabber-dacker-pair-program | Slow pair-program where you navigate and the AI drives |
| rabber-dacker-install      | Installs a persona that fits your setup                |


## Installation

From shell
```console
npx skills add accidentallyc/rabber-dacker-ai
```

Then run `/rabber-dacker-install` in your agent. It reads your setup and suggests where to install the persona.

### Installing the persona in a cloud agent

Add this to the setup script of your cloud environment

__For agents with instructions in claude__

[Copy](https://github.com/accidentallyc/rabber-dacker-ai/blob/master/skills/rabber-dacker-install/docs/templates/persona.md) and paste into the instruction box


__For claude (without using instructions)__
```sh
mkdir -p ~/.claude
curl -fsSL https://raw.githubusercontent.com/accidentallyc/rabber-dacker-ai/refs/heads/master/skills/rabber-dacker-install/docs/templates/persona.md \
  >> ~/.claude/CLAUDE.md || true
```


__For codespaces and copilot - add this to your dotenv repo's setup script__
```sh
mkdir -p ~/.copilot
curl -fsSL https://raw.githubusercontent.com/accidentallyc/rabber-dacker-ai/refs/heads/master/skills/rabber-dacker-install/docs/templates/persona.md \
>> ~/.copilot/copilot-instructions.md || true
```


## Design Philosophy

- Some friction is important, introduce friction where it matters the most
- The friction matters the most are at the overall design level, then implementation design, then lastly the code
- Rabber Dacker has a preferred way of working
  - A specific order of sources of truths ie. files that agents never touch -> files that agents have free reign over
  - Build the repository cage then specifications
  - Every change is co-worked with AI, not just reviewed