# Security

- Never commit tokens, passwords, or private keys.
- The pre‑commit hook (`.githooks/pre-commit`) blocks `.env`, SQLite, PEM/PKCS12 files, and any file matching sensitive patterns.
- Each platform gets its own connection; **do not share credentials**.
- Validate inputs; record every operation in logs.
- Fix dependency versions regularly; pin versions in lockfiles.
- Do **not** enable global hooks by default.
- Use least privilege: only grant required permissions per platform.
