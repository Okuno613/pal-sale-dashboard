// Run a Python 3 command through whichever interpreter this machine actually has.
// Windows often has only `python` (or the `py` launcher); Linux usually `python3`;
// the Microsoft Store `python3` stub is skipped because it fails the version probe.
import { spawnSync } from 'node:child_process';

const shell = process.platform === 'win32';
const candidates = [
  { cmd: 'python', prefix: [] },
  { cmd: 'python3', prefix: [] },
  { cmd: 'py', prefix: ['-3'] },
];

let launcher = null;
for (const candidate of candidates) {
  const probe = spawnSync(candidate.cmd, [...candidate.prefix, '-V'], { stdio: 'ignore', shell });
  if (probe.status === 0) {
    launcher = candidate;
    break;
  }
}

if (!launcher) {
  console.error('Python 3.10+ not found. Install Python or make python / python3 / py available on PATH.');
  process.exit(1);
}

const result = spawnSync(launcher.cmd, [...launcher.prefix, ...process.argv.slice(2)], { stdio: 'inherit', shell });
process.exit(result.status ?? 1);
