---
name: commit
description: Commit the current changes without a Co-Authored-By line. Use when the user types /commit or asks to commit.
disable-model-invocation: true
---

1. Run `git status` and `git diff`. Stage only files that belong to the change; never `.env*` or secrets.
2. Write a Conventional Commit message in English (`feat: ... (T33)`), matching `git log --oneline -5`.
3. Commit. Add no `Co-Authored-By` or other attribution line. Never push.
