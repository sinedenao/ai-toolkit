# AI Toolkit — Generic IA Development Tools Library

A cross‑platform, vendor‑independent library of reusable AI tools, skills, agents, workflows, hooks, and adapters for **Claude Code**, **OpenAI Codex**, **Gemini CLI**, and **GitHub Copilot**.

## Structure

```
ai-toolkit/
├── skills/               # Agent Skills (SKILL.md frontmatter)
│   ├── general/
│   │   └── code-review/
│   └── technologies/...
├── agents/               # Specialized expert agents
├── workflows/            # Declarative workflows
├── hooks/                # Multiplatform hooks (common + adapters)
├── adapters/             # Platform‑specific adapters (claude, codex, gemini, copilot)
├── mcp/                  # MCP server integration guide
├── installer/            # Selective install command (`npx ai-toolkit install --platform X`)
├── scripts/              # Validation / helper scripts
├── tests/                # Basic structural & smoke tests
├── docs/                 # Architecture decisions
├── manifest/             # Component registry (versions, deps)
└── README.md
```

## Install

```bash
# Local install (all components)
npx ai-toolkit install

# Per platform
npx ai-toolkit install --platform claude
npx ai-toolkit install --platform codex
npx ai-toolkit install --platform gemini
npx ai-toolkit install --platform copilot

# Install specific skill
npx ai-toolkit install --skill code-review

# Update / remove
ai-toolkit update
ai-toolkit remove <skill>
```

The installer preserves existing configs and does **not** overwrite user‑specific settings.

## Quickstart

```bash
cd ai-toolkit
npx skills add ai-toolkit-code-review -a claude-code
```

See `skills/general/code-review/SKILL.md` for the skill definition.

## Features

- **Agent Skills** – reusable procedures via `SKILL.md` frontmatter.
- **Specialized agents** – `agents/<role>/AGENT.md` define expertise and limits.
- **Workflows** – declarative steps (`workflows/<name>/WORKFLOW.md`).
- **Hooks** – multiplatform hooks (`hooks/common/`, `hooks/adapters/`).
- **MCP** – integrate external servers without storing credentials.
- **Installer** – idempotent, conflict detection, safe removal.
- **Security** – pre‑commit blocking of secrets, least‑privilege connections.

## License

MIT
