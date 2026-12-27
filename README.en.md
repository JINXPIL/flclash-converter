[Русский](./README.md) · **English** · [Español](./README.es.md) · [简体中文](./README.zh.md) · [繁體中文](./README.zh-TW.md) · [فارسی](./README.fa.md)

# Network Builder & INCY Tool

**[Download apps](https://github.com/JINXPIL/flclash-converter/releases/latest)** · [Profiles](https://jinxpil.github.io/flclash-converter/install.html?lang=en) · [Report a bug](https://github.com/JINXPIL/flclash-converter/issues/new)

| Open in browser | Best for |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | Combine links or files, review the node list and export FlClash YAML or Xray JSON. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | Open an INCY or HAPP profile, edit its JSON and save a file or link. |

**Network Builder · Input formats** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

## Edit a file

1. In either app, select **Tabs** → **Open** and choose a JSON, YAML or text file. If you already have text in the main editor, choose **From editor** to work on a copy.
2. Make your changes and select **Validate**. On a phone, open **☰** for more commands.
3. **Save as** downloads a separate file. **Apply** replaces the main editor’s text with the active tab after confirmation.

`Ctrl+F` Find and replace · `Ctrl+G` Go to line · `Ctrl+Enter` Validate

To compare edits or restore an earlier copy, open Versions beside Tabs.

**Editor settings** · Use **Aa** to resize text and **⚙** to configure the toolbar and backups. Choose AMOLED or Frutiger Aero in the theme picker.

## Choose a download

In [Assets](https://github.com/JINXPIL/flclash-converter/releases/latest), match the app name and platform. For example, the portable INCY Tool for Windows x64 starts with `INCY-Tool-` and ends in `-Windows-x64.exe`.

| System | File |
| --- | --- |
| Android 8+ | `.apk` · One APK per app |
| Windows · x64, ARM64, x86 | `.msi` (installer) · `.exe` (portable) |
| Linux · x64, ARM64 | `.deb` · `.AppImage` (x64 only) |
| macOS · Intel | `-macOS-x64.dmg` |
| macOS · Apple Silicon | `-macOS-arm64.dmg` |

**Browser / PWA** · Go online for the first visit. For quick access, choose Install app or Add to Home Screen if your browser offers it.

**[Docker](./docker/README.md) · AMD64 / ARM64**

From the project directory, run `docker compose up -d --build --wait` → [localhost:8080](http://localhost:8080/)

## Updates and data

**Before updating**, export important documents to files. Install over the existing app. Uninstalling or clearing site data can erase local drafts and history.

**Package not published yet?** Files appear as builds finish. Check the OS, processor and file extension in the [release](https://github.com/JINXPIL/flclash-converter/releases/latest). If your file is missing, check the [build status](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) and try again later.

**Privacy.** The browser parses text locally. Update checks contact GitHub. Downloads and node tests contact the relevant servers. Country lookup sends the node address to GeoJS. Remove keys, private links and QR codes from bug reports.

---

[JINXPIL](https://github.com/JINXPIL) · [Release history](https://github.com/JINXPIL/flclash-converter/releases) · [Release guide](./RELEASING.md)
