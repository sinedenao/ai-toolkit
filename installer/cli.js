#!/usr/bin/env node
/**
 * ai-toolkit CLI (MVP)
 * Commands: install, doctor
 * Flags: --platform <claude|codex|gemini|copilot> --skill <name> --global --dry-run
 */
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.resolve(__dirname, '..');
const SKILLS_DIR = path.join(ROOT, 'skills');

const PLATFORMS = {
  claude: {
    project: (cwd) => path.join(cwd, '.claude', 'skills'),
    global: () => path.join(os.homedir(), '.claude', 'skills'),
    kind: 'skilldir'
  },
  codex: {
    project: (cwd) => path.join(cwd, '.codex', 'skills'),
    global: () => path.join(os.homedir(), '.agents', 'skills'),
    kind: 'skilldir'
  },
  gemini: {
    project: (cwd) => path.join(cwd, '.gemini', 'commands'),
    global: () => path.join(os.homedir(), '.gemini', 'commands'),
    kind: 'command'
  },
  copilot: {
    project: (cwd) => path.join(cwd, '.github', 'prompts'),
    global: () => path.join(cwd, '.github', 'prompts'),
    kind: 'prompt'
  }
};

function walkSkills(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkSkills(full, acc);
    else if (entry.name === 'SKILL.md') acc.push(path.dirname(full));
  }
  return acc;
}

function readDescription(skillDir) {
  const file = path.join(skillDir, 'SKILL.md');
  if (!fs.existsSync(file)) return '';
  const content = fs.readFileSync(file, 'utf8');
  const m = content.match(/^description:\s*["']?(.*?)["']?\s*$/m);
  return m ? m[1] : '';
}

function getSkills() {
  return walkSkills(SKILLS_DIR).map((dir) => ({
    dir,
    name: path.basename(dir),
    description: readDescription(dir)
  }));
}

function copyDir(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true });
}

function install(opts) {
  const skills = getSkills();
  if (!skills.length) {
    console.error('No skills found under', SKILLS_DIR);
    process.exit(1);
  }
  const selected = opts.skill ? skills.filter((s) => s.name === opts.skill) : skills;
  if (!selected.length) {
    console.error('Skill not found:', opts.skill);
    process.exit(1);
  }
  const plat = PLATFORMS[opts.platform];
  if (!plat) {
    console.error('Unknown platform:', opts.platform, '— use:', Object.keys(PLATFORMS).join(', '));
    process.exit(1);
  }
  const cwd = process.cwd();
  const base = opts.global ? plat.global() : plat.project(cwd);

  for (const s of selected) {
    if (opts.dryRun) {
      console.log(`[dry-run] would install ${s.name} -> ${base}`);
      continue;
    }
    if (plat.kind === 'skilldir') {
      const dest = path.join(base, s.name);
      copyDir(s.dir, dest);
      console.log(`✓ ${s.name} -> ${dest}`);
    } else if (plat.kind === 'command') {
      const dest = path.join(base, `${s.name}.toml`);
      fs.mkdirSync(base, { recursive: true });
      const body = fs.readFileSync(path.join(s.dir, 'SKILL.md'), 'utf8');
      const toml = `description = ${JSON.stringify(s.description || s.name)}\nprompt = ${JSON.stringify(body)}\n`;
      fs.writeFileSync(dest, toml);
      console.log(`✓ ${s.name} -> ${dest}`);
    } else if (plat.kind === 'prompt') {
      const dest = path.join(base, `${s.name}.prompt.md`);
      fs.mkdirSync(base, { recursive: true });
      fs.copyFileSync(path.join(s.dir, 'SKILL.md'), dest);
      console.log(`✓ ${s.name} -> ${dest}`);
    }
  }
  console.log('\nDone.');
}

function doctor() {
  console.log('ai-toolkit doctor');
  console.log('  node:', process.version);
  console.log('  root:', ROOT);
  const skills = getSkills();
  console.log('  skills found:', skills.map((s) => s.name).join(', ') || '(none)');
  const manifest = path.join(ROOT, 'manifest', 'manifest.json');
  try {
    JSON.parse(fs.readFileSync(manifest, 'utf8'));
    console.log('  manifest: OK');
  } catch (e) {
    console.error('  manifest: INVALID');
    process.exitCode = 1;
  }
  for (const [name, p] of Object.entries(PLATFORMS)) {
    const target = p.project(process.cwd());
    console.log(`  ${name} target:`, target, fs.existsSync(target) ? '(exists)' : '(not present)');
  }
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--platform') args.platform = argv[++i];
    else if (a === '--skill') args.skill = argv[++i];
    else if (a === '--global') args.global = true;
    else if (a === '--dry-run') args.dryRun = true;
    else if (a === '--help' || a === '-h') args.help = true;
    else if (!a.startsWith('--')) args._.push(a);
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const cmd = args._[0];
  if (!cmd || args.help) {
    console.log(`Usage:
  ai-toolkit install --platform <claude|codex|gemini|copilot> [--skill <name>] [--global] [--dry-run]
  ai-toolkit doctor`);
    return;
  }
  if (cmd === 'install') install(args);
  else if (cmd === 'doctor') doctor();
  else {
    console.error('Unknown command:', cmd);
    process.exit(1);
  }
}

if (require.main === module) main();
