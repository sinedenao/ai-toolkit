#!/usr/bin/env bash
# validate.sh — basic structural sanity check for ai-toolkit
set -euo pipefail

REQUIRED=("README.md" "CONTRIBUTING.md" "SECURITY.md" "LICENSE" "manifest/manifest.json" "IMPLEMENTATION-STATUS.md")
for f in "${REQUIRED[@]}"; do
  if [[ -f "$f" ]]; then echo "✓ $f"; else echo "✗ MISSING: $f"; exit 1; fi
done

if [[ -d "skills/general/code-review/" ]]; then echo "✓ skills/general/code-review/"; else echo "✗ MISSING skills/general/code-review/"; exit 1; fi

if [[ -d "agents/code-reviewer/" ]]; then echo "✓ agents/code-reviewer/"; else echo "✗ MISSING agents/code-reviewer/"; exit 1; fi

echo "Validation passed."
