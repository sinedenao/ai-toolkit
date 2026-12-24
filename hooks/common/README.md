# Common Hooks

- **Pre‑commit**: blocks commits containing `.env`, SQLite, PEM/PKCS12, private keys.
- **Post‑commit**: runs lint, test, and secret detection.
- **Events**: optional external event emission (not enabled globally).

Implementation follows `.githooks/pre-commit` script; see `install/README.md` for details.
