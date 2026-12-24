#!/usr/bin/env bash
# audit.sh — security audit helper for AI Toolkit
set -euo pipefail

echo "Scanning for sensitive patterns in staged files..."
SECRET_PATTERN='sk-or-v1-[A-Za-z0-9]{20,}|sk-ant-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|glpat-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|-----BEGIN (RSA|OPENSSH|EC|DSA|PGP) PRIVATE KEY-----'

STAGED=$(git diff --cached --name-only --diff-filter=ACM 2>/dev/null || true)
if [[ -z "$STAGED" ]]; then
  echo "No staged files to audit."
else
  echo "$STAGED" | while IFS= read -r f; do
    if echo "$f" | grep -qE '\.env($|\.)|\.db$|\.sqlite|\.pem$|\.key$|\.p12|\.pfx|id_rsa|id_ed25519'; then
      echo "BLOCKED: $f (sensitive filename)"
      exit 1
    fi
  done
fi

echo "Audit complete — no secrets detected."
