# Zed extensions for iOS projects

Three [Zed](https://zed.dev) extensions for files in Xcode and CocoaPods projects that Zed doesn't highlight by default.

| Folder | Files | Language name in Zed |
| --- | --- | --- |
| `xcconfig/` | `.xcconfig` | XCConfig |
| `objective-cpp/` | `.mm` | Objective-C++ |
| `cocoapods/` | `Podfile`, `.podspec` | CocoaPods |
| `cocoapods/` | `Podfile.lock`, `Manifest.lock` | Podfile.lock |

All of them provide syntax highlighting, comment toggling and the outline panel. They don't include completion or error checking.

## Install

1. In Zed, open the command palette and run `zed: install dev extension`.
2. Select the `xcconfig` folder.
3. Repeat for the `objective-cpp` and `cocoapods` folders.

Zed builds the grammars itself, so the first install downloads its build tools and takes longer. If an install fails, run `zed: open log`.

Some other extensions claim the same files: Objective-C claims `.mm`, and Ruby claims `Podfile`. If you use either one, add this to your Zed settings so these extensions win:

```json
"file_types": {
  "Objective-C++": ["mm"],
  "CocoaPods": ["Podfile"]
}
```

## Good to know

In an `.xcconfig` file, `//` starts a comment even inside a URL, so `https://example.com` is cut to `https:`. Xcode does the same, and the highlighting shows it.

In a `.mm` file, highlighting can be off around an `#if` that cuts a class or a statement in half, such as two `@interface` lines that share one body. The parser reads the file without running the preprocessor, so it sees both halves.

## Develop

```sh
npm install
npm test
```

`tree-sitter-xcconfig/` and `tree-sitter-objcpp/` hold the grammars for `.xcconfig` and `.mm`. Zed loads them from a commit, so after changing a grammar or moving this folder:

1. If you changed `grammar.js`, run `npm run generate --prefix` followed by the grammar's folder.
2. Commit the change.
3. Run `node scripts/link-grammar.mjs`.
4. Reinstall the matching dev extension.

`tree-sitter-objcpp/` is based on [VladimirMakaev/tree-sitter-objcpp](https://github.com/VladimirMakaev/tree-sitter-objcpp) (MIT). This copy adds support for macros such as `RCT_EXPORT_METHOD`, `__has_include` checks, and a few smaller cases.

## Before publishing

- Push this repo, then set the grammar's `repository` in `xcconfig/extension.toml` and `objective-cpp/extension.toml` to its public URL. They point to a local folder for now.
- Add a `repository` line to each `extension.toml` file.
- GitHub warns about files over 50 MB, and `tree-sitter-objcpp/src/parser.c` is 53 MB. The limit is 100 MB, so the push still works.
- The Objective-C extension already claims `.mm`, so Zed's reviewers may ask for this to be merged into it.
- The Ruby extension already covers `Podfile`, so Zed's reviewers may object to `cocoapods` as a separate extension.
