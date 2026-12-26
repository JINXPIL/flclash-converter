# Shared document editor

Edit studio.js and studio.css here. Run `npm ci --ignore-scripts` and `node build.cjs` from this directory. Commit both generated HTML files so downloaded pages and the Android and desktop builds include the same offline CodeMirror modes, fold helpers, search cursor and YAML parser. The block includes the upstream licenses.

From the repository root, run `node tests/studio.cjs` with playwright-core and Chrome. After building both Android targets, `node tests/studio-recovery.cjs` serves the packaged assets in an isolated Chrome context, simulates a WebView message and crashes that test renderer. It does not exercise Android intent routing.

## Storage

Each app uses its own IndexedDB database with current and previous sessions. Writes follow 320 ms of inactivity (900 ms in low resource mode). A changed previous session is retained at most once per minute. Private sid links skip automatic session storage. Backups contain unencrypted text. Clearing tab backups does not remove snapshots saved separately under Versions. Export important work separately.

## Native imports

Desktop associations pass regular UTF-8 documents via OS startup arguments or macOS Opened events. Android accepts content URIs and shared text. Imports are limited to 12 files and 5 MiB combined per native batch. Applying a tab to the main editor requires confirmation. Export uses Save As, leaving the original input file intact.
