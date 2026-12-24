---
name: "git-workflow"
description: "Git workflow conventions: branching model, commit message format, pre-commit hooks, and push/merge etiquette."
arguments: []
triggers: []
rules: []

# Git Workflow Skill

## Overview
Recommended Git practices for team projects.

## Branching
- Main is always deployable.
- Feature branches: `feature/<short-description>`.
- Bugfix branches: `bugfix/<issue>-<short-description>`.
- Never commit directly to main.

## Commit Messages
Format: `type: subject` (imperative, lowercase, max 50 chars).
Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `style`.

## Pre‑commit Hooks
- Run lint and secret detection before commit.
- See `hooks/common/pre-commit.sh`.

## Merge Etiquette
- Squash feature branches into main.
- Require tests/lint to pass before merge.
- Resolve conflicts before rebasing.

## Commands
- `git status`, `git log --oneline`, `git rebase -i main`, `git push -u origin <branch>`.
