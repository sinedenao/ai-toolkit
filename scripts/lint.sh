#!/usr/bin/env bash
# lint.sh — basic lint/audit for AI Toolkit
set -euo pipefail

echo "Checking required files..."
node tests/test-structure.js

echo "Checking manifest..."
if [[ -f manifest/manifest.json ]]; then
  node -e "JSON.parse(require('fs').readFileSync('manifest/manifest.json','utf8')) && echo 'manifest OK'"
else
  echo "MISSING manifest/manifest.json"
  exit 1
fi

echo "Checking SKILL.md frontmatter..."
if [[ -f skills/general/code-review/SKILL.md ]]; then
  head -5 skills/general/code-review/SKILL.md | grep -q "^---" && echo "code-review SKILL.md frontmatter OK" || echo "WARNING: no frontmatter"
else
  echo "MISSING skills/general/code-review/SKILL.md"
  exit 1
fi

echo "All checks passed."
