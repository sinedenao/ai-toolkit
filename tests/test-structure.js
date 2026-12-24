// test-structure.js — basic structural smoke test for AI Toolkit
const fs = require('fs');
const path = require('path');

// Resolve repo root relative to this file (portable: works locally and in CI)
const base = path.resolve(__dirname, '..');
const checks = [
  'README.md',
  'CONTRIBUTING.md',
  'SECURITY.md',
  'LICENSE',
  'manifest/manifest.json',
  'IMPLEMENTATION-STATUS.md',
  'skills/general/code-review/SKILL.md',
  'agents/code-reviewer/AGENT.md',
  'workflows/code-review/WORKFLOW.md'
];

let ok = true;
checks.forEach(c => {
  const p = path.join(base, c);
  if (fs.existsSync(p)) { console.log(`✓ ${c}`); } else { console.log(`✗ MISSING: ${c}`); ok = false; }
});
process.exit(ok ? 0 : 1);
