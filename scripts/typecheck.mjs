import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const sourceDirectories = ['src', 'scripts', 'tests'];
const sourceFiles = [];

function collectJavaScript(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      collectJavaScript(fullPath);
    } else if (/\.(?:mjs|js)$/.test(entry.name)) {
      sourceFiles.push(fullPath);
    }
  }
}

for (const directory of sourceDirectories) {
  const fullPath = path.join(root, directory);
  if (!fs.existsSync(fullPath)) throw new Error(`Missing source directory: ${directory}`);
  collectJavaScript(fullPath);
}

for (const file of sourceFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

console.log(`JavaScript syntax check passed for ${sourceFiles.length} files.`);
