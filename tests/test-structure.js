// test-structure.js — basic structural smoke test for AI Toolkit
const fs = require('fs');
const path = require('path');

const base = 'c:\\Projetos\\ai-toolkit';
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
