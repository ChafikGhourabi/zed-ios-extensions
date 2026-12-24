// Points the xcconfig and Objective-C++ extensions at the grammars committed in this folder.
// Run it after changing a grammar or moving the repo, then reinstall the dev extension.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();
const grammars = [
  { extension: 'xcconfig', name: 'xcconfig', folder: 'tree-sitter-xcconfig' },
  { extension: 'objective-cpp', name: 'objcpp', folder: 'tree-sitter-objcpp' },
];

const changed = grammars.filter(({ folder }) => git('status', '--porcelain', '--', folder));
if (changed.length) {
  console.error(`Commit your changes in ${changed.map((g) => g.folder).join(' and ')} first: Zed loads grammars from a commit.`);
  process.exit(1);
}

const repository = pathToFileURL(root).href;
for (const { extension, name, folder } of grammars) {
  const rev = git('log', '-1', '--format=%H', '--', folder);
  const manifest = join(root, extension, 'extension.toml');
  const text = readFileSync(manifest, 'utf8')
    .replace(/^repository = "(file:.*)?"$/m, `repository = "${repository}"`)
    .replace(/^rev = ".*"$/m, `rev = "${rev}"`);
  writeFileSync(manifest, text);

  // Zed refuses to reuse its copy of the grammar if the repo has moved since.
  const copy = join(root, extension, 'grammars', name);
  if (existsSync(join(copy, '.git'))) {
    execFileSync('git', ['--git-dir', join(copy, '.git'), 'remote', 'set-url', 'origin', repository]);
  }
  console.log(`${name} grammar: ${repository} at ${rev.slice(0, 7)}`);
}
