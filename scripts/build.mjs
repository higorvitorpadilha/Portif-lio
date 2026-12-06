import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const validation = spawnSync(
  process.execPath,
  [path.join(root, 'scripts', 'verify-build.mjs')],
  { stdio: 'inherit' }
);
if (validation.error) throw validation.error;
if (validation.status !== 0) process.exit(validation.status ?? 1);

const outputDirectory = path.join(root, 'dist');
fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });
for (const entry of ['index.html', 'styles.css', 'src']) {
  fs.cpSync(path.join(root, entry), path.join(outputDirectory, entry), { recursive: true });
}

for (const entry of ['index.html', 'styles.css', 'src/app.js']) {
  if (!fs.existsSync(path.join(outputDirectory, entry))) {
    throw new Error(`Build output is missing ${entry}`);
  }
}

console.log('Static site built in dist/.');
