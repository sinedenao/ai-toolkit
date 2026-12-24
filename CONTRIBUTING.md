# Contributing to AI Toolkit

1. Fork the repository and clone locally.
2. Run `npm install` (or `pnpm install` if using pnpm) to pull dependencies.
3. Add your skill under `skills/<category>/<name>/SKILL.md`.
4. Create an agent folder under `agents/<role>/AGENT.md`.
5. Write a workflow under `workflows/<name>/WORKFLOW.md`.
6. Follow `.githooks/pre-commit` to block secrets (`.env`, DB files, keys).
7. Commit with clear messages; **never** commit secrets or overwrite personal configs.
8. Push only to the main branch after review/merge.
