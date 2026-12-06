import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function run(cmd, cwd = ROOT) {
  execSync(cmd, { cwd, stdio: 'inherit' });
}

function capture(cmd, cwd = ROOT) {
  return execSync(cmd, { cwd, encoding: 'utf8' }).trim();
}

// 1. Recompile all 4 standalone decks locally into dist/
console.log('🔨 Building all 4 standalone decks locally...');
run('node scripts/build-all.mjs', ROOT);

// 2. Read origin URL & local sshCommand from main repo
const remoteUrl = capture('git remote get-url origin', ROOT);
let sshCommand = '';
try {
  sshCommand = capture('git config --local core.sshCommand', ROOT);
} catch {
  // default system ssh
}

// 3. Copy dist/ into a clean temp dir and force-push directly to gh-pages branch
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'yz-gh-pages-'));
try {
  fs.cpSync(DIST, tmpDir, { recursive: true });
  run('git init -b gh-pages', tmpDir);
  if (sshCommand) {
    run(`git config core.sshCommand "${sshCommand}"`, tmpDir);
  }
  run('git add -A', tmpDir);
  const stamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
  run(`git commit -m "deploy: local build (${stamp})"`, tmpDir);
  run(`git remote add origin "${remoteUrl}"`, tmpDir);
  console.log(`\n🚀 Pushing dist/ directly to ${remoteUrl} (branch: gh-pages)...`);
  run('git push --force origin gh-pages', tmpDir);
  console.log('\n✅ Deployed dist/ directly to gh-pages! Zero cloud recompile needed.');
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
