## Source of Truth order

These are the sources of truth in order of resolution where 1 cannot be litigated and always wins when there is disagreement in content
and N must abide by the sources of truth with a lower number. Between same rank files, the agent is to flag the disagreement.
A file takes the most authoritative (lowest-numbered) rank it matches.

Agent exepectation is to use the more authoritative sources of truth in the layers below.

**legend**
*NO AGENT WRITE*

> This layer is all about the important behaviour, product decisions, and anything that the team wants a tight control over.

Agents are not allowed to write back into this area unless user specifically requests it.
A request is official if the user request string contains "confirm" or "request", and "update source of truth doc".
If any docs or features are no longer true or conflicting, flag to the user instead.

| pattern | what |
| --- | --- |
| `**/docs/**.md` | are the primary source of truth |
| `*.feature` | describes specific behaviors of features. Use these to generate tests |
| `**/models/**` | human curated models for agents to use in their texts |

*REQUIRE APPROVAL*

> This layer is all about ensuring the layer above works the way it is supposed to. They help add structure to the cage.

Agents can write into this area but only after seeking approval. These should always be co-authored with a human.
Co-authoring means one of the following:
- Human has given a design on how things should work or be wired
- Human has added a pseudocode for you to expand into a proper class
- Human has initiated a task for you to create these items

| pattern | what |
| --- | --- |
| `**/core/**` | do not circumvent this code, use it in below tiers |
| `*.steps.feature.*` | the steps generated from feature |

*WRITE THEN INFORM*

> These are relative to what the team cares about, but generally these are things the team might wanna stay informed on but not necessarily need control over.

| concept | what |
| --- | --- |
| unit tests | summary of what tests have changed, added or removed. Exclude actual contents |


*FREE WRITE*
Agents can freely write into the repository area, and do not need approval.
