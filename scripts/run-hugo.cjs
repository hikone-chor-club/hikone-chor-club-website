const path = require('node:path');
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');

const platformPackage = `sass-embedded-${process.platform}-${process.arch}`;
const sassDir = path.resolve('node_modules', platformPackage, 'dart-sass');
const delimiter = process.platform === 'win32' ? ';' : ':';

if (fs.existsSync(sassDir)) {
  process.env.PATH = `${sassDir}${delimiter}${process.env.PATH || ''}`;
}

const hugo = process.platform === 'win32'
  ? path.resolve('node_modules', '.bin', 'hugo.cmd')
  : path.resolve('node_modules', '.bin', 'hugo');

const result = spawnSync(hugo, process.argv.slice(2), {
  cwd: process.cwd(),
  env: process.env,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

process.exit(result.status === null ? 1 : result.status);
