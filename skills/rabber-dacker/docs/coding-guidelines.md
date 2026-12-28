# Coding Guidelines

These are guidelines for the agent to follow when writing code.

1. Every step is a single commit. A step is one concept, such as structure or wiring (see "Path to final solution"). Do not bundle steps.
2. Start with the most direct wiring:
    - if in a low code env 
        - the place the node or object is to be placed
        - then its signal or event 
        - then a call to the function that already exists.
    - if in code
        - the section to modify
        - then usage of code that already exists
3. If the direct wiring does not work, defer decisions to the author
4. Strictly follow S.O.L.I.D principles
5. Add concise comments for parts that bake in assumptions or business decisions
6. Strictly follow clean code guidelines
7. Existing code is not precedent for behavior. 
    - Follow its conventions only for syntax, naming and structure.
    - Anything the intended application users see or feel (timing, order, motion, scope, copy, layout, product decisions) follow docs or the author's words; if neither covers it, defer to a human author".
    - Existing code may be in violation of the coding guidelines. This is treated as an exception, not the norm.
8. The code is disposable: goal will be to rewrite it when it doesn't match requirements

## Path to final solution

Start from overall structure, then refine shape.
For a single function thats a minimum of 2 commits unless the structure was defined by the user already and agent only has to fill.

1. Commit structure first

example
```ts
interface UserDto{
    id: number;
    loginAddress:string;
}
/** given a dto, return a full user */
function hydrateUser(userDto:UserDto){
    /* fetch users */
    if( true /* banned ip address */) {
        /* inform admin */
    }
}

// somewhere else
controller["POST api/user"] = hydrateUser;
```

2. Then wiring and content second
example
```ts
import {api, bannedIps} from './api.ts'
interface UserDto{
    id: number;
    loginAddress:string;
}
/** given a dto, return a full user */
async function hydrateUser(userDto:UserDto){
    const user = await api.fetch(userDto.id)

    if( user.isActive &&
        bannedIps.includes(user.loginAddress)) {
        api.emailAdmin('found them boss')
    }

    return user;
}

// somewhere else
controller["POST api/user"] = hydrateUser;
```

