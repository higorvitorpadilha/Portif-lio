import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'index.html',
  'styles.css',
  'src/data.js',
  'src/i18n.js',
  'src/isometric.js',
  'src/tilt.js',
  'src/terminal.js',
  'src/app.js',
  'vercel.json',
  'package.json',
];

for (const file of requiredFiles) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) throw new Error(`Missing required file: ${file}`);
  if (fs.statSync(fullPath).size === 0) throw new Error(`Required file is empty: ${file}`);
}

for (const file of ['package.json', 'vercel.json']) {
  JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
}

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const tag of ['<main', '<header', '<canvas', '<section', '<nav']) {
  if (!html.toLowerCase().includes(tag)) throw new Error(`Missing main tag: ${tag}`);
}

console.log('Build verification passed.');
