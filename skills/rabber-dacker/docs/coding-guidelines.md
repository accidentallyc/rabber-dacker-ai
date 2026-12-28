# Coding Guidelines

These are guidelines for the agent to follow when writing code.

1. Every change is a single commit.
2. Start with the most direct wiring: the node or object where I put it, its signal or event, and a call to the function that already exists.
3. If the direct wiring does not work, defer decisions to the author
4. Strictly follow S.O.L.I.D principles
5. Add concise comments for parts that bake in assumptions or business decisions
6. Strictly follow clean code guidelines
7. Existing code is not precedent for behavior. 
    - Follow its conventions only for syntax, naming and structure. For anything the player sees or feels (timing, order, motion, scope, copy, layout), but docs or author's words decide. 
    - Existing code may be in violation of the coding guidelines. This is treated as an exception, not the norm.

## Path to final solution

Start from overall structure, then refine shape.
For a single function thats a minimum of 2 commits unless the structure was defined by the user already and agent only has to fill.

1. Commit structure first

example
```js
interface UserDto{
    id: number;
    loginAddress:string;
}
function hydrateUser(userDto:UserDto){
    /* fetch users */
    if( /* banned ip address */) {
        /* inform admin */
    }
}

// somewhere else
controller["POST api/user"] = hydrateUser;
```

2. Then wiring and content second
example
```js
import {api} from './api.ts'
interface UserDto{
    id: number;
    loginAddress:string;
}
function hydrateUser(userDto:UserDto){
    /* fetch users */
    const user = await api.fetch(userDto.id)

    if( user.isActive &
        & bannedIps.include(user.loginAddres)) {
        api.emailAdmin('found them boss')
    }

    return user;
}

// somewhere else
controller["POST api/user"] = hydrateUser;
```

