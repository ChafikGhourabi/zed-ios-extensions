// Checks each extension's languages against small fixtures, using the real grammars.
// Run with: npm test, or for one language: node tests/check.mjs podfile-lock
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const cli = join(root, 'tree-sitter-xcconfig/node_modules/.bin/tree-sitter');
const fixture = (name) => join(root, 'tests/fixtures', name);

// Each highlight: [text, the style Zed should end up using].
const languages = [
  {
    dir: 'xcconfig/languages/xcconfig',
    files: {
      'Runner.xcconfig': {
        highlights: [
          ['// Shared settings', 'comment'],
          ['#include?', 'preproc'],
          ['"Pods/Pods-Runner.debug.xcconfig"', 'string'],
          ['PRODUCT_NAME', 'property'],
          ['$(', 'punctuation.special'],
          ['TARGET_NAME', 'variable.special'],
          ['rfc1034identifier', 'function'],
          ['1.2.3', 'number'],
          ['NO', 'boolean'],
          ['sdk', 'attribute'],
          ['iphoneos*', 'string.special'],
          ['arm64', 'string'],
          [';', 'punctuation.delimiter'],
          ['=', 'operator'],
        ],
        outline: ['Pods/Pods-Runner.debug.xcconfig', 'PRODUCT_NAME', 'MARKETING_VERSION', 'ENABLE_BITCODE', 'ARCHS', 'OTHER_LDFLAGS'],
      },
    },
  },
  {
    dir: 'objective-cpp/languages/objective-cpp',
    files: {
      'LocationModule.mm': {
        highlights: [
          ['// Shares the location', 'comment'],
          ['#import', 'preproc'],
          ['<React/RCTBridgeModule.h>', 'string'],
          ['#if', 'preproc'],
          ['__has_include', 'function'],
          ['NS_ASSUME_NONNULL_BEGIN', 'preproc'],
          ['@interface', 'keyword'],
          ['@implementation', 'keyword'],
          ['@end', 'keyword'],
          ['@property', 'keyword'],
          ['nonatomic', 'attribute'],
          ['LocationModule', 'type'],
          ['CLLocationManager', 'type'],
          ['RCT_EXPORT_MODULE', 'preproc'],
          ['RCT_EXPORT_METHOD', 'preproc'],
          ['getLocation', 'function'],
          ['resolver', 'function'],
          ['RCTPromiseResolveBlock', 'type'],
          ['resolve', 'variable.parameter'],
          ['instancetype', 'type'],
          ['startWithAccuracy', 'function'],
          ['accuracy', 'variable.parameter'],
          ['requestAuthorization', 'function'],
          ['@selector', 'keyword'],
          ['@available', 'keyword'],
          ['@"location"', 'string'],
          ['self', 'variable.special'],
          ['super', 'variable.special'],
          ['YES', 'boolean'],
          ['nil', 'constant.builtin'],
          ['std', 'type'],
          ['make_shared', 'function'],
          ['kDistance', 'constant'],
          ['10.5', 'number'],
          ['return', 'keyword'],
          ['auto', 'keyword'],
          ['\\n', 'string.escape'],
        ],
        outline: ['mark - Setup', 'Accuracy', 'LocationModule', 'manager', 'LocationModule', 'RCT_EXPORT_MODULE', 'getLocation', 'init', 'startWithAccuracy', 'timeout', 'distanceBetween'],
      },
    },
  },
  {
    dir: 'cocoapods/languages/cocoapods',
    files: {
      Podfile: {
        highlights: [
          ['# Minimum version', 'comment'],
          ['platform', 'keyword'],
          [':ios', 'string.special.symbol'],
          ["'15.1'", 'string'],
          ['use_frameworks!', 'keyword'],
          ['abstract_target', 'keyword'],
          ['pod', 'function'],
          ['inherit!', 'keyword'],
          ['use_modular_headers!', 'keyword'],
          ['post_install', 'keyword'],
          ['do', 'keyword'],
          ['end', 'keyword'],
          ['build_settings', 'function'],
          ['installer', 'variable'],
          ['true', 'boolean'],
        ],
        outline: ['Shared', 'Alamofire', 'Runner', 'post_install'],
      },
      'Networking.podspec': {
        highlights: [
          ['Pod', 'type'],
          ['name', 'property'],
          ['version', 'property'],
          ['dependency', 'function'],
          ['BUILD', 'type'],
          ['#{', 'punctuation.special'],
        ],
        outline: ['Core'],
      },
    },
  },
  {
    dir: 'cocoapods/languages/podfile-lock',
    files: {
      'Podfile.lock': {
        highlights: [
          ['PODS', 'keyword'],
          ['SPEC CHECKSUMS', 'keyword'],
          ['Alamofire (5.8.0)', 'string'],
          ['Firebase/Core (10.1.0)', 'string'],
          ['"GoogleUtilities/Logger (7.0)"', 'string'],
          ['Alamofire', 'property'],
          [':path', 'property'],
          ['-', 'punctuation.list_marker'],
        ],
        outline: ['PODS', 'Alamofire (5.8.0)', 'Firebase/Core (10.1.0)', '"GoogleUtilities/Logger (7.0)"', 'EXTERNAL SOURCES', 'SPEC CHECKSUMS', 'COCOAPODS'],
      },
    },
  },
];

// Captures documented at https://zed.dev/docs/extensions/languages
const known = {
  highlights: 'attribute boolean comment constant constant.builtin function keyword number operator preproc property punctuation punctuation.bracket punctuation.delimiter punctuation.list_marker punctuation.special string string.escape string.regex string.special string.special.symbol type variable variable.special variable.parameter'.split(' '),
  outline: ['name', 'item', 'context', 'context.extra', 'annotation'],
  brackets: ['open', 'close'],
  indents: ['indent', 'start', 'end', 'outdent'],
  overrides: ['comment', 'comment.inclusive', 'string'],
};

const run = (command, args) => execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

function grammarFolder(manifest, name) {
  const section = manifest.split(`[grammars.${name}]`)[1]?.split('\n[')[0] ?? '';
  const value = (key) => section.match(new RegExp(`^${key} = "(.*)"`, 'm'))?.[1];
  const [repository, rev, path] = [value('repository'), value('rev'), value('path')];
  if (path?.startsWith('tree-sitter-')) return join(root, path);
  if (!repository || !rev) throw new Error(`grammar "${name}" needs a repository and a rev`);
  const folder = join(root, '.cache', `${name}-${rev}`);
  if (!existsSync(join(folder, 'src/parser.c'))) {
    mkdirSync(folder, { recursive: true });
    run('git', ['-C', folder, 'init', '-q']);
    run('git', ['-C', folder, 'fetch', '-q', '--depth', '1', repository, rev]);
    run('git', ['-C', folder, 'checkout', '-q', 'FETCH_HEAD']);
  }
  return folder;
}

function captures(grammar, query, file) {
  const output = run(cli, ['query', '--captures', '--grammar-path', grammar, query, file]);
  return [...output.matchAll(/capture: \d+ - ([\w.]+), start: \((\d+), (\d+)\), end: \((\d+), (\d+)\)(?:, text: `(.*)`)?/g)]
    .map(([, name, ...rest]) => ({ name, at: rest.slice(0, 4).join(), text: rest[4] }));
}

// The CLI prints an unrelated setup warning before the real error.
const reason = (error) => String(error.stderr || error.message).replace(/[\s\S]*language grammars\.\s*/, '').trim().split('\n').slice(0, 4).join(' ');

let failures = 0;
function check(label, test) {
  try {
    const problem = test();
    if (problem) throw new Error(problem);
    console.log(`  ok    ${label}`);
  } catch (error) {
    failures += 1;
    console.log(`  FAIL  ${label}: ${reason(error)}`);
  }
}

const only = process.argv[2] ?? '';
for (const { dir, files } of languages.filter((l) => l.dir.endsWith(only))) {
  console.log(dir);
  const folder = join(root, dir);
  let config, grammar;
  check('config and grammar load', () => {
    config = readFileSync(join(folder, 'config.toml'), 'utf8');
    const manifest = readFileSync(join(folder, '../../extension.toml'), 'utf8');
    grammar = grammarFolder(manifest, config.match(/^grammar = "(.*)"/m)[1]);
  });

  for (const [name, expected] of Object.entries(files)) {
    check(`${name} is recognized`, () => {
      const suffixes = [...(config.match(/^path_suffixes = \[(.*)\]/m)?.[1] ?? '').matchAll(/"([^"]+)"/g)].map((m) => m[1]);
      return suffixes.some((s) => name === s || name.endsWith(`.${s}`)) ? '' : `not matched by ${suffixes}`;
    });
    check(`${name} parses without errors`, () => {
      run(cli, ['parse', '--quiet', '--grammar-path', grammar, fixture(name)]);
    });
    check(`${name} highlights`, () => {
      const winners = new Map();
      for (const c of captures(grammar, join(folder, 'highlights.scm'), fixture(name))) winners.set(c.at, c);
      const wrong = expected.highlights.filter(([text, style]) => ![...winners.values()].some((c) => c.text === text && c.name === style));
      return wrong.map(([text, style]) => `${text} should be ${style}, got ${[...winners.values()].filter((c) => c.text === text).map((c) => c.name)}`).join('; ');
    });
    check(`${name} outline`, () => {
      const names = captures(grammar, join(folder, 'outline.scm'), fixture(name)).filter((c) => c.name === 'name').map((c) => c.text);
      return JSON.stringify(names) === JSON.stringify(expected.outline) ? '' : `got ${JSON.stringify(names)}`;
    });
  }

  check('every query compiles and uses captures Zed supports', () => {
    const queries = readdirSync(folder).filter((f) => f.endsWith('.scm'));
    for (const file of queries) {
      const names = readFileSync(join(folder, file), 'utf8').replace(/;.*|"(?:\\.|[^"\\])*"/g, '').match(/@[\w.]+/g) ?? [];
      const unknown = names.map((n) => n.slice(1)).filter((n) => !n.startsWith('_') && !known[file.replace('.scm', '')]?.includes(n));
      if (unknown.length) return `${file} uses ${unknown}`;
      captures(grammar, join(folder, file), fixture(Object.keys(files)[0]));
    }
    return queries.length ? '' : 'no queries';
  });
}

console.log(failures ? `\n${failures} failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
