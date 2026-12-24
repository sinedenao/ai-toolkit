# OpenAI Codex CLI Adapter

## Skills (verified from official docs — developers.openai.com/codex/skills)
- **PROJECT**: `$REPO/.codex/skills/` — root skills available to any subfolder.
- **USER**: `$HOME/.agents/skills/` — personal skills for any repository.
- **ADMIN**: `/etc/codex/skills/` — machine‑wide location.
- **SYSTEM**: bundled skills (`skill-creator`, `skill-installer`), enabled by default.
- Format: `SKILL.md` (Agent Skills open standard).
- Symlinked skill folders are followed when scanning.

## Enable / Disable
```toml
# ~/.codex/config.toml
[[skills.config]]
path = "/path/to/skill/SKILL.md"   # absolute path matches one file
enabled = false
# or by name:
[[skills.config]]
name = "code-review"
enabled = true
```
- Disable bundled system skills per project: trusted `.codex/config.toml` → `[skills.bundled] enabled = false`.
- Restart Codex after config changes.

## Optional metadata
- `agents/openai.yaml` (interface, policy, dependencies) for ChatGPT desktop integration.

## Instructions
- `AGENTS.md` at repo root (Codex native instructions file).

## Curated install
- Use `$skill-installer <name>` inside Codex to install curated skills.
- For distribution of multiple skills, prefer **plugins**.
