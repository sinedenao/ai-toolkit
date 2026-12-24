---
name: "documentation"
description: "Guidelines for writing and maintaining project documentation: README, CLAUDE.md, API docs, and inline comments."
arguments: []
triggers: []
rules: []

# Documentation Skill

## Overview
Ensure every project has discoverable, up‑to‑date documentation for developers and AI agents.

## Files to Maintain
- `README.md` – setup, prerequisites, env vars, run commands.
- `CLAUDE.md` – architecture, conventions, commands for AI agents.
- `backend/README.md` (optional) – service‑specific notes.
- `frontend/README.md` (optional) – build, test, deploy.
- `docs/` – architecture decision records (ADR), diagrams.
- Inline comments – explain “why”, not “what”.

## Minimum Sections in README
1. Project purpose.
2. Stack.
3. Prerequisites.
4. Local run steps (`install`, `env`, `db`, `dev`).
5. Environment variables table.
6. Project structure.
7. Deploy instructions.
8. Security notes (secrets, pre‑commit hook).

## Conventions
- Write in the project language (Portuguese for Vicentinos).
- Keep `CLAUDE.md` concise; use skills for detailed procedures.
- Update docs together with code changes (pre‑commit reminder).
