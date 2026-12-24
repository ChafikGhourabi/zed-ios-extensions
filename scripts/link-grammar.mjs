// Points the xcconfig extension at the grammar committed in this folder.
// Run it after changing the grammar or moving the repo, then reinstall the dev extension.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();

if (git('status', '--porcelain', '--', 'tree-sitter-xcconfig')) {
  console.error('Commit your changes in tree-sitter-xcconfig first: Zed loads the grammar from a commit.');
  process.exit(1);
}

const repository = pathToFileURL(root).href;
const rev = git('log', '-1', '--format=%H', '--', 'tree-sitter-xcconfig');
const manifest = join(root, 'xcconfig/extension.toml');
const text = readFileSync(manifest, 'utf8')
  .replace(/^repository = "(file:.*)?"$/m, `repository = "${repository}"`)
  .replace(/^rev = ".*"$/m, `rev = "${rev}"`);
writeFileSync(manifest, text);

// Zed refuses to reuse its copy of the grammar if the repo has moved since.
const copy = join(root, 'xcconfig/grammars/xcconfig');
if (existsSync(join(copy, '.git'))) {
  execFileSync('git', ['--git-dir', join(copy, '.git'), 'remote', 'set-url', 'origin', repository]);
}
console.log(`xcconfig grammar: ${repository} at ${rev.slice(0, 7)}`);
