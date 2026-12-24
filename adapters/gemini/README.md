# Gemini CLI Adapter

## Status: PARTIAL / TO VERIFY
Official docs page (`docs/customization.md`) returned 404 during research; details below are based on the public repository structure and must be validated against current docs before production use.

## Instructions
- `GEMINI.md` files provide hierarchical context (project root, subfolders, user home `~/.gemini/GEMINI.md`, global).

## Custom slash commands
- `.gemini/commands/<name>.toml` (project) and `~/.gemini/commands/` (user); TOML with `description` and `prompt`.

## MCP
- Configured in `.gemini/settings.json` (`mcpServers` section).

## Skills
- No native Agent Skills concept documented (as of research date). Adapt skills as custom commands or GEMINI.md sections.
- `vercel-labs/skills` CLI lists Gemini CLI support — verify target directory before install.

## Hooks
- No hook system documented — do not invent events.
