# Claude Code Adapter

## Skills
- **Project**: `.claude/skills/<skill-name>/SKILL.md` (relative to project root).
- **User (global)**: `~/.claude/skills/<skill-name>/SKILL.md`.
- **Format**: Markdown with YAML frontmatter (`name`, `description` required).
- **Trigger**: automatic when relevant to the conversation (driven by `description`) or explicit via `/skill-name`.
- **Arguments**: `$ARGUMENTS`, `$ARGUMENTS[N]`, named `arguments:` list.
- **Body loads only when used** (progressive disclosure) — keep frontmatter description concise (≈1024 char limit).
- Do **not** use characters like `<`/`>` in `name`.

## Agents (subagents)
- `.claude/agents/<name>.md` with frontmatter (`name`, `description`, optional `tools`, `model`).

## Hooks
- Configured in `.claude/settings.json` (events: PreToolUse, PostToolUse, etc.). Enable **manually**, never globally by default.

## Instructions
- Project instructions: `CLAUDE.md` at repo root.

## Install (from this repo)
```bash
cp -r skills/general/code-review <project>/.claude/skills/code-review
# or use the open CLI:
npx skills add <this-repo> --skill code-review -a claude-code
```
