# GitHub Copilot Adapter

## Status: PARTIAL / TO VERIFY
Docs page for custom instructions returned 404 during research; validate against current docs.github.com before enabling.

## Custom instructions
- `.github/copilot-instructions.md` — repo‑level guidance for Copilot Chat.

## Prompt files (custom chat modes)
- `.github/prompts/*.prompt.md` — reusable prompts invoked as `/name` in Copilot Chat.

## Skills
- Follow the open Agent Skills spec; `vercel-labs/skills` CLI supports Copilot as an installation target — verify resulting directory (`agents/` style paths) before use.

## Agents
- `.github/agents/` — custom agents (Copilot coding agent format; verify current schema).

## Hooks
- None native; use repository webhooks/actions instead — do not invent events.
