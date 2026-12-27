<a name="top"></a>

[Русский](./README.md) · **English** · [Español](./README.es.md) · [简体中文](./README.zh.md) · [繁體中文](./README.zh-TW.md) · [فارسی](./README.fa.md)

# Network Builder & INCY Tool

**Want a ready-made JINXPIL profile?** Open the [profiles page](https://jinxpil.github.io/flclash-converter/install.html?lang=en). To work with your own files or change settings, choose an editor below.

**[Download apps](https://github.com/JINXPIL/flclash-converter/releases/latest)** · [Profiles](#profiles) · [Report a bug](https://github.com/JINXPIL/flclash-converter/issues/new)

| Open in browser | Best for |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | Combine links or files, review the node list and export FlClash YAML or Xray JSON. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | Open an INCY or HAPP profile, edit its JSON and save a file or link. |

[Quick start](#start) · [Edit a file](#editor) · [Choose a download](#download) · [Supported inputs](#formats) · [FAQ](#faq)

### How the tools differ

A converter is enough for a one-off format change. **Network Builder** helps when several files overlap. You can remove duplicates, check latency and review the result before export.

A text editor can edit JSON. **INCY Tool** can also unpack a profile link and rebuild it after edits. Both tools prepare files. A separate client such as FlClash, INCY or Happ handles the connection.

A node is one server entry. A subscription is a URL the client uses to fetch a list of nodes. A profile defines client rules. The profile alone does not grant server access.

<a name="profiles"></a>

## Why use the profiles page?

One link lets you check the profile name and date, choose an app and move from desktop to phone. When the author updates the same address, you can revisit it instead of searching old messages for a new attachment. Check the date before importing.

Choose a language at the top of the INCY and Happ installation page. The QR code and Share button keep the selected language and app.

| Platform | Action |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=en) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=en) |
| Throne | [Throne · Profiles and guides](./Throne/Throne.en.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| Profile editor | [Edit an INCY or Happ profile](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**Share** · Share a link to this page

**Copy** · Copy the profile link for manual import

**QR** · Scan with your phone’s camera. This page will open, then the app. The code contains a page URL, so use the camera instead of the scanner in INCY or Happ.

**Windows** · If Windows cannot open a long link, the green button copies the profile. Paste it into the app.

If the download fails, the page uses the last copy saved on this device.

<details>
<summary><b>Copy a profile or file URL</b></summary>

**INCY**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=en
```

**Happ**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=en
```

**Mihomo · ULTIMATE.yml**

```text
https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/ULTIMATE.yml
```

**Mihomo · routing.yaml**

```text
https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/routing.yaml
```

</details>

<a name="start"></a>

## 🚀 Quick start

### Network Builder

<a href="./media/builder-pc-en.png"><img src="./media/builder-pc-en.png" alt="Network Builder · Desktop" width="100%"></a>

Drop a file into the input area or paste one link per line. For a repository root URL, enter the branch and file path.

| What do you want to do? | Link handling mode | Result |
| --- | --- | --- |
| Select and edit individual nodes | **Download and extract nodes**<br>► Import nodes | A list of nodes to test, sort and export |
| Keep a subscription for updates | **Add subscription to configuration**<br>► Add subscriptions | The source URL in YAML. Use a built-in FlClash template. |

Click the button below the input. Check the report, choose an export format and review the result before downloading.

<details>
<summary><b>Branch and file path</b></summary>

For a repository root URL, enter the branch and file path separately. For example, use these values for a file in the configs folder on the main branch.

- Branch → `main`
- File path from repository root → `configs/list.txt`

If you have a direct file URL, paste the full link.

</details>

### INCY Tool

<a href="./media/incy-pc-en.png"><img src="./media/incy-pc-en.png" alt="INCY Tool · Desktop" width="100%"></a>

Paste a link, Base64 or JSON into the source field and run detection. Check the name, edit the profile and save. Select INCY or HAPP under export. Copy the full link for the client. The shorter MINI link opens in INCY Tool. Download JSON for a backup.

<a name="editor"></a>

## Edit a file

1. In either app, select **Tabs** → **Open** and choose a JSON, YAML or text file. If you already have text in the main editor, choose **From editor** to work on a copy.
2. Make your changes and select **Validate**. On a phone, open **☰** for more commands.
3. **Save as** downloads a separate file. **Apply** replaces the main editor’s text with the active tab after confirmation.

`Ctrl+F` Find and replace · `Ctrl+G` Go to line · `Ctrl+Enter` Validate

To compare edits or restore an earlier copy, open Versions beside Tabs.

**Editor settings** · Use **Aa** to resize text and **⚙** to configure the toolbar and backups. Choose AMOLED or Frutiger Aero in the theme picker.

<details>
<summary><b>Try a sample without private data</b></summary>

To try it, open Tabs, create a JSON document and paste the example. Replace Demo with your own name, validate and save a copy. Your main document stays unchanged.

```json
{
  "Name": "Demo"
}
```

</details>

### Zoom and mobile controls

Click the percentage or **Aa**. **Desktop site** fits a wide page to the screen. Adjust interface and font separately or choose **Fit width**.

On Android, use Share to send text or a file. Select × on a tab to close it or ↶ beside the tabs to reopen the last one. Open documents are stored locally without encryption by default.

<p align="center">
<a href="./media/builder-phone-en.png"><img src="./media/builder-phone-en.png" alt="Network Builder · Phone · AMOLED" width="38%"></a>
<a href="./media/incy-phone-en.png"><img src="./media/incy-phone-en.png" alt="INCY Tool · Phone · Frutiger Aero" width="38%"></a>
</p>

<a name="download"></a>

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

<details>
<summary><b>Installation and updates</b></summary>

From 17.17, desktop **Update** checks GitHub Releases. Save your work before confirming. The app verifies SHA-256 against GitHub and opens MSI, DMG or DEB. Finish installation in the system. AppImage opens the folder with the new file.

From 17.18.0, portable Windows apps replace the verified EXE in place after confirmation and restart. Download the EXE manually once if upgrading from 17.17.x. The filename stays the same, so check the version in the app.

</details>

<details>
<summary><b>Release files</b></summary>

To run a page in your browser, download its HTML file under **Assets**. The ZIP contains all three pages, profiles, six READMEs and Throne guides.

- `Network-Builder-X.Y.Z.html` · Network Builder
- `INCY_Tool.html` · INCY Tool
- `install.html` · INCY / Happ
- `Network-Builder-vX.Y.Z.zip` · HTML + JSON + YAML + README

JSON profiles, DEEPLINK files, Mihomo configurations and the Tauri source archive are also available separately. See `SHA256SUMS.txt` for checksums. Installers are included only when supplied for that version.

[Release guide (RU)](./RELEASING.md)

</details>

<a name="formats"></a>

## 📂 Supported inputs

- **File links** · GitHub, GitLab, Codeberg, Gitea, SourceHut, Bitbucket
- **Other sources** · GitHub Gist, Pastebin, Rentry, Dropbox
- **Files and text** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

| Protocol | Link prefix |
| --- | --- |
| VLESS / VMess | `vless://` · `vmess://` |
| Trojan | `trojan://` |
| Hysteria2 | `hysteria2://` · `hy2://` |
| Shadowsocks / ShadowsocksR | `ss://` · `ssr://` |

<details>
<summary><b>Clients</b></summary>

**💻 Desktop (Win/Mac/Linux)** · [Throne](https://github.com/throneproj/Throne) · [Happ](https://www.happ.su/main) · [v2RayTun](https://v2raytun.com/) · [v2rayN](https://github.com/2dust/v2rayN) · [FlClash](https://github.com/chen08209/FlClash) · [Karing](https://github.com/KaringX/karing) · [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)

**🤖 Android** · [v2RayTun](https://v2raytun.com/) · [FlClash](https://github.com/chen08209/FlClash) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Exclave](https://github.com/ExclaveNetwork/Exclave) · [Sing-box](https://github.com/SagerNet/sing-box) · [Hiddify App](https://github.com/hiddify/hiddify-app) · [v2rayNG](https://github.com/2dust/v2rayNG) · [Karing](https://github.com/KaringX/karing) · [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)

**🍏 iOS** · [v2RayTun](https://v2raytun.com/) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Karing](https://apps.apple.com/us/app/karing/id6472431552) · [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968) · [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) · [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475) · [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)

</details>

<a name="faq"></a>

## 💡 FAQ

<details>
<summary><b>Why won’t a link load?</b></summary>

Remote downloads have a 12 MB limit and a 15-second timeout per file. If CORS blocks a request, download the file yourself and open it in the app.

</details>

<details>
<summary><b>Why are there fewer nodes than in my file?</b></summary>

Import treats matching protocol, server and port as a duplicate. The preview shows the first 300 cards. This display limit does not truncate the list.

</details>

<details>
<summary><b>What if a node fails the browser test?</b></summary>

Some servers ignore browser requests. Check the node in your client before removing it.

</details>

## Updates and data

**Before updating**, export important documents to files. Install over the existing app. Uninstalling or clearing site data can erase local drafts and history.

**Package not published yet?** Files appear as builds finish. Check the OS, processor and file extension in the [release](https://github.com/JINXPIL/flclash-converter/releases/latest). If your file is missing, check the [build status](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) and try again later.

**Privacy.** The browser parses text locally. Update checks contact GitHub. Downloads and node tests contact the relevant servers. Country lookup sends the node address to GeoJS. Remove keys, private links and QR codes from bug reports.

[JINXPIL](https://github.com/JINXPIL) · [Release history](https://github.com/JINXPIL/flclash-converter/releases) · [Release guide](./RELEASING.md)

## ⭐ Star history

[![Star history](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Back to top](#top)
