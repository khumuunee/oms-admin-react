// Stop hook: run `npx tsc -b` when TS files changed; on errors, block the stop
// so Claude sees the errors and fixes them.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

let input = {};
try {
  input = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  // no stdin — continue with defaults
}

// Already continuing because of a previous block: don't loop forever.
if (input.stop_hook_active === true) process.exit(0);

const cwd = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const isWin = process.platform === 'win32';

const status = spawnSync('git', ['status', '--porcelain', '-uall'], { cwd, encoding: 'utf8' });
if (status.status === 0) {
  const touchesTs = status.stdout
    .split(/\r?\n/)
    .some((line) => /\.(ts|tsx|mts|cts)"?$/.test(line) || /tsconfig[\w.-]*\.json"?$/.test(line));
  if (!touchesTs) process.exit(0);
}

const tsc = spawnSync(isWin ? 'npx.cmd' : 'npx', ['tsc', '-b'], {
  cwd,
  encoding: 'utf8',
  shell: isWin,
});

if (tsc.status === 0) process.exit(0);

const output = `${tsc.stdout ?? ''}${tsc.stderr ?? ''}`.trim();
const lines = output.split(/\r?\n/);
const shown = lines.slice(0, 60).join('\n') + (lines.length > 60 ? `\n... (${lines.length - 60} more lines)` : '');

process.stdout.write(
  JSON.stringify({
    decision: 'block',
    reason: `npx tsc -b failed. Fix these TypeScript errors:\n${shown}`,
  }),
);
process.exit(0);
