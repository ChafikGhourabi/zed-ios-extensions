# Zed extensions for iOS projects

Two [Zed](https://zed.dev) extensions for files in Xcode and CocoaPods projects that Zed doesn't highlight by default.

| Folder | Files | Language name in Zed |
| --- | --- | --- |
| `xcconfig/` | `.xcconfig` | XCConfig |
| `cocoapods/` | `Podfile`, `.podspec` | CocoaPods |
| `cocoapods/` | `Podfile.lock`, `Manifest.lock` | Podfile.lock |

Both provide syntax highlighting, comment toggling and the outline panel. They don't include completion or error checking.

## Install

1. In Zed, open the command palette and run `zed: install dev extension`.
2. Select the `xcconfig` folder.
3. Repeat for the `cocoapods` folder.

Zed builds the grammars itself, so the first install downloads its build tools and takes longer. If an install fails, run `zed: open log`.

If you also use the Ruby extension, it claims `Podfile` too. To always use this one, add this to your Zed settings:

```json
"file_types": {
  "CocoaPods": ["Podfile"]
}
```

## Good to know

In an `.xcconfig` file, `//` starts a comment even inside a URL, so `https://example.com` is cut to `https:`. Xcode does the same, and the highlighting shows it.

## Develop

```sh
npm install
npm test
```

`tree-sitter-xcconfig/` holds the `.xcconfig` grammar. Zed loads it from a commit, so after changing the grammar or moving this folder:

1. Run `npm run generate --prefix tree-sitter-xcconfig` if you changed `grammar.js`.
2. Commit the change.
3. Run `node scripts/link-grammar.mjs`.
4. Reinstall the `xcconfig` dev extension.

## Before publishing

- Push this repo, then set `repository` under `[grammars.xcconfig]` in `xcconfig/extension.toml` to its public URL. It points to a local folder for now.
- Add a `repository` line to both `extension.toml` files.
- The Ruby extension already covers `Podfile`, so Zed's reviewers may object to `cocoapods` as a separate extension.
