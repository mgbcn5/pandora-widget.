import { spawn } from 'node:child_process';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const children = [['--prefix','server','start'], ['--prefix','client','run','dev']].map(args => spawn(npm, args, { stdio: 'inherit', shell: process.platform === 'win32' }));
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill();
  process.exitCode = code;
}
for (const child of children) { child.on('exit', code => stop(code ?? 1)); child.on('error', () => stop(1)); }
process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
