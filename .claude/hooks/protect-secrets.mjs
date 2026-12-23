// PreToolUse hook: block Claude from reading/editing secret & deploy config files.
// Exit code 2 blocks the tool call; stderr is shown to Claude as the reason.
import { readFileSync } from 'node:fs';

const PROTECTED = [
  { name: '.env', re: /(^|[\\/\s"'`=:*])\.env(?!\.example\b)(\.[\w.-]+)?(?=$|[\s"'`\\/;|&)*])/ },
  { name: '.dev.vars', re: /(^|[\\/\s"'`=:*])\.dev\.vars\b/ },
  { name: 'wrangler config', re: /\bwrangler\.(jsonc|json|toml)\b/ },
];

// Paths inside node_modules are fine, but only that path is exempt, not the rest of the command.
// A path with `..` can lead back out of node_modules, so it is still checked.
const dropNodeModulesPaths = (value) =>
  value.replace(/[^\s"'`;|&<>()]*\bnode_modules\b[^\s"'`;|&<>()]*/g, (path) => (path.includes('..') ? path : ''));

let input;
try {
  input = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0);
}

const ti = input.tool_input ?? {};
const candidates = [ti.file_path, ti.notebook_path, ti.path, ti.pattern, ti.glob, ti.command]
  .filter((v) => typeof v === 'string' && v.length > 0)
  .map(dropNodeModulesPaths);

for (const value of candidates) {
  const hit = PROTECTED.find((p) => p.re.test(value));
  if (hit) {
    process.stderr.write(
      `Blocked by protect-secrets hook: ${input.tool_name} touches a protected file (${hit.name}).\n` +
        `Do not read or modify secrets / deploy config. Ask the user to make this change manually.\n`,
    );
    process.exit(2);
  }
}

process.exit(0);
