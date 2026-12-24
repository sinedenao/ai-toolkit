# Copilot Adapter Hooks

GitHub Copilot does not have a native hook system (events such as PreToolUse/PostToolUse are not exposed via the CLI). 

**Workarounds**
- Use repository‑level workflows (GitHub Actions) to enforce lint/tests on push.
- Store custom instructions in `.github/copilot-instructions.md` for guidance.
- For security checks, rely on the pre‑commit hook defined in `hooks/common/pre-commit.sh`.
