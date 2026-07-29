---
name: commit-msg
description: Generates a conventional commit message from staged changes and
  commits with it. Triggered when the user says "write a commit message",
  "commit this", "generate a commit", or similar. Stops and asks the user to
  stage changes first if nothing is staged.
---

Check for staged changes with `git diff --staged --stat`.
If nothing is staged, stop and tell the user to stage their changes first — do not proceed.

Read the staged diff with `git diff --staged`. Generate a commit message in this format:

```
type(scope): short description

- bullet: what changed
- bullet: why it changed
```

Types: feat, fix, refactor, chore, docs, test

Show the generated message to the user before committing.
Run `git commit -m` with the generated message.
