---
name: "docker"
description: "Docker and docker-compose conventions for multi‑service local development."
arguments: []
triggers: []
rules: []

# Docker Skill

## Overview
Containerize Node.js services and Postgres for reproducible local environments.

## docker-compose.yml
- `postgres` service on port 5434 (or 5432).
- `backend` service (Node) exposing port 5000.
- `frontend` service (React) exposing port 3000.
- Networks share `app-network`.

## Dockerfile (backend)
- Multi‑stage: build deps → copy source → run `npm start`.
- Use `node:22-alpine` base.
- Set `WORKDIR /app`.

## Conventions
- `.dockerignore` excludes `node_modules`, `.env`, `dist`, `build`.
- Environment variables passed via `.env` file, never hardcoded.
- Healthcheck on backend `/health`.
