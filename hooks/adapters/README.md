# Adapter Hooks

Each adapter defines its own hook implementation under `hooks/adapters/<adapter>/`. They map platform‑specific events to common hooks. Examples: security check, format validation, command audit. No global activation — enable per platform.
