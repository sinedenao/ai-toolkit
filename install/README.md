# Installer

Interface for selective installation:

```bash
ai-toolkit install --platform claude
ai-toolkit install --platform codex
ai-toolkit install --platform gemini
ai-toolkit install --platform copilot

ai-toolkit install --skill code-review
ai-toolkit update
ai-toolkit doctor
ai-toolkit remove <skill>
```

The installer:
- Identifies the platform.
- Asks for global vs per‑project install.
- Installs only selected components.
- Records versions and detects conflicts.
- Preserves existing configs.

Prioritizes idempotency and safe removal.
