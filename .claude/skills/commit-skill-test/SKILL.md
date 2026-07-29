---
name: commit-skill-test
description: Generates a conventional commit message from staged changes
  and commits. Triggered when you say "write a commit message", "commit
  this", or "generate a commit".
when-to-use: Use when the user has staged changes and wants a well-formatted
  conventional commit message without specifying format manually.
---

Check for staged changes with `git diff --staged`.
If nothing is staged, stop and tell the user to stage their changes first.

Read the staged diff. Generate a commit message in this format:
type(scope): short description

- bullet: what changed
- bullet: why it changed

Types: feat, fix, refactor, chore, docs, test

Show the generated message to the user before committing.
Run `git commit -m` with the generated message.