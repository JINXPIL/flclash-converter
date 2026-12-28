<a name="top"></a>

<p align="center">
  <a href="./README.en.md"><b>🇺🇸 English</b></a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder &amp; INCY Tool</h1>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/Open%20in%20browser-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open in browser"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/Download%20release-263244?style=for-the-badge&logo=github&logoColor=white" alt="Download release"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=en"><img src="https://img.shields.io/badge/Install%20profile-08795C?style=for-the-badge&logo=github&logoColor=white" alt="Install profile"></a>
</p>

<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=Release" alt="Release"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=Downloads" alt="Downloads"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=Stars" alt="Stars"></a>
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=en">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=en">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">All releases</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">Report a bug</a>
</p>

<p align="center">
  <a href="#profiles">Profiles</a> · <a href="#start">Quick start</a> · <a href="#editor">Edit a file</a> · <a href="#download">Choose a download</a><br>
  <a href="#formats">Formats</a> · <a href="#clients">Clients</a> · <a href="#tools">Reference and related projects</a> · <a href="#faq">FAQ</a> · <a href="#changes">Updates and data</a> · <a href="#stars">⭐ Star history</a>
</p>

**Want a ready-made JINXPIL profile?** Open the [profiles page](https://jinxpil.github.io/flclash-converter/install.html?lang=en). To work with your own files or change settings, choose an editor below.

| Open in browser | Best for |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | Combine links or files, review the node list and export FlClash YAML or Xray JSON. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | Open an INCY or HAPP profile, edit its JSON and save a file or link. |

### How the tools differ

A converter is enough for a one-off format change. **Network Builder** helps when several files overlap. You can remove duplicates, check latency and review the result before export.

A text editor can edit JSON. **INCY Tool** can also unpack a profile link and rebuild it after edits. Both tools prepare files. A separate client such as FlClash, INCY or Happ handles the connection.

A node is one server entry. A subscription is a URL the client uses to fetch a list of nodes. A profile defines client rules. The profile alone does not grant server access.

<a name="profiles"></a>

## What the JINXPIL preset does for INCY and Happ

**A preset is a set of client rules.** A subscription supplies a list of servers. The preset tells the app how to handle requests to different addresses. It helps you move familiar settings to a new phone or use the same rules in INCY and Happ without entering each address by hand.

| What changes | Example from the current profile |
| --- | --- |
| Local network | Addresses such as `localhost` and `home.arpa` use a direct route. This is useful when opening a local dashboard. |
| Filtering | Some advertising domains are blocked. Ads served from the same address as the page content may still appear. |
| DNS | The preset specifies services that look up IP addresses for site names. These may differ from your previous DNS settings. |

**The preset is optional.** If you have custom rules or use workplace DNS, save your current profile and compare settings first. Restore your copy if something stops working. A preset does not supply a server or guarantee faster speeds.

**Review rules before import** · [INCY JSON](./INCY/DEFAULT.json) · [Happ JSON](./HAPP/DEFAULT.json)

### Why use the profiles page?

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

[↑ Back to top](#top)

<details>
<summary><b>Installation details</b></summary>

<p align="center">
  <img src="media/install-page.png" alt="Profile install page" width="280">
</p>

* 🔀 **INCY / Happ Switch:** Your choice is remembered. The app can be preselected right in the link — `install.html?app=incy` or `install.html?app=happ`.
* 📱 **QR Code for Phones:** On desktop the code is shown right away — point your phone camera at it, the page opens and then launches the app. Tap the code to show it full screen. *(The config link itself weighs tens of kilobytes and does not fit into a QR code, so the code carries the page address instead.)*
* 🚀 **Auto-Launch on Mobile:** If the app is specified in the link, the page opens it automatically once the profile is loaded. If nothing happens, a hint with a link to install the client appears.
* 💾 **Works Without GitHub:** The last downloaded version is cached on the device and used when GitHub is unreachable.
* 🏷️ **See What You Install:** The profile name and update date are read straight from the config link.
* 💻 **On Windows PCs — via clipboard:** The full profile link is longer than Windows can pass to an app, so the button copies the profile and the page shows where to paste it in the app. On phones it is still one tap. The full link is also available via “Copy” and a field for manual import.

</details>

<details>
<summary><b>🔮 INCY Config Tool (Ultimate PWA)</b></summary>

In INCY Tool, open JSON or a profile link, review the rules, choose INCY or Happ and copy the link. For messaging, choose INCY-MINI and unpack it in INCY Tool.

</details>

<details>
<summary><b>🎯 Ready Presets</b></summary>

<table width="100%">
<thead><tr><th align="left">Platform</th><th align="left">Configuration</th><th align="left">Import Link</th></tr></thead>
<tbody>
<tr>
  <td>👑 <b>Throne</b><br><i>(Desktop Client)</i></td>
  <td>Balanced split-tunneling (domestic services direct, blocked resources via VPN) with integrated AdBlock.</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/Throne/Throne_INSTALL.DEEPLINK">Throne · Deep Link</a><br>
    <a href="./Throne/Throne.en.md">📄 View Description</a>
  </td>
</tr>
<tr>
  <td>📱 <b>Happ (Routing)</b></td>
  <td>Optimized routing rules with built-in ad blocking.</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=en">⚡ Quick Install (1-Click)</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/HAPP/DEFAULT.json">📄 View JSON</a>
  </td>
</tr>
<tr>
  <td>📱 <b>INCY (Routing)</b></td>
  <td>Optimized routing rules with built-in ad blocking.</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=en">⚡ Quick Install (1-Click)</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/INCY/DEFAULT.json">📄 View JSON</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(VPS Routing)</i></td>
  <td>Clean routing ruleset (Direct / Proxy / Block) for VPS server deployment.</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/routing.yaml">⚡ Copy RAW (routing.yaml)</a><br>
    <a href="https://github.com/JINXPIL/flclash-converter/blob/main/MIHOMO/routing.yaml">📄 View File</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(Full Config)</i></td>
  <td>v79.0 Ultimate (DPI mitigation, strict TLS enforcement).</td>
  <td><a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/ULTIMATE.yml">🔗 Import YML Config</a></td>
</tr>
</tbody>
</table>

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

<details>
<summary><b>Screenshots</b></summary>

<p align="center">
  <a href="./media/Gemini_Generated_Image_w0ysv7w0ysv7w0ys.png" target="_blank">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./media/Gemini_Generated_Image_w0ysv7w0ysv7w0ys.png">
      <img alt="JSON to YAML" src="./media/Gemini_Generated_Image_w0ysv7w0ysv7w0ys.png" width="48%">
    </picture>
  </a>

  <a href="./media/firefox_DHEZPiG4oz.png" target="_blank">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./media/firefox_DHEZPiG4oz.png">
      <img alt="Converter" src="./media/firefox_DHEZPiG4oz.png" width="48%">
    </picture>
  </a>
</p>

</details>

<a name="editor"></a>

## Edit a file

1. In either app, select **Tabs** → **Open** and choose a JSON, YAML or text file. If you already have text in the main editor, choose **From editor** to work on a copy.
2. Make your changes and select **Validate**. On a phone, open **☰** for more commands.
3. **Save as** downloads a separate file. **Apply** replaces the main editor’s text with the active tab after confirmation.

`Ctrl+F` Find and replace · `Ctrl+G` Go to line · `Ctrl+Enter` Validate

To compare edits or restore an earlier copy, open Versions beside Tabs.

**Editor settings** · Use **Aa** to resize text and **⚙** to configure the toolbar and backups. Choose AMOLED or Frutiger Aero in the theme picker.

### ☰ · 17.20.0

Open **Compare** in **☰**. The main text is on the left. Edit the result on the right, or switch between them on a phone. Choose **Back**, check the counts and syntax, then **Apply**. Cancel leaves the main text intact.

**Roll back** returns to the last checkpoint. In **Backups**, choose ★ to pin a copy or save it as a file. With local backups off, recovery lasts only until the page closes. Formatting YAML removes comments.

Use **☰ → App status → Copy diagnostics** to share a report without file names or document contents.

Select **AMOLED** in Appearance and enable protection. After 90 idle seconds the page dims, then turns black at 3 minutes. Tap once to resume. Device brightness stays unchanged.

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

On a phone, **Aa** at the bottom controls text size, wrapping and line numbers. **⛶** hides the bars. **☰** opens commands and documents even when the keyboard is visible.

<p align="center">
<a href="./media/builder-phone-en.png"><img src="./media/builder-phone-en.png" alt="Network Builder · Phone · AMOLED" width="38%"></a>
<a href="./media/incy-phone-en.png"><img src="./media/incy-phone-en.png" alt="INCY Tool · Phone · Frutiger Aero" width="38%"></a>
</p>

[↑ Back to top](#top)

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

### 📱 Android 8 or later

In **Desktop mode**, select a panel on the left. Wide screens show it beside the editor. Tap **Code** to hide it. Builder’s **Wrap** changes only how long lines appear. **Fullscreen** expands the editor. Save your changes, tap **Update** and confirm in Android. For versions before 17.15, install the new APK manually over the old version first.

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

<a name="clients"></a>

## 📱 Clients

<details>
<summary><b>💻 Desktop (Win/Mac/Linux)</b></summary>

* [Throne](https://github.com/throneproj/Throne) — 👑 Modern cross-platform successor to NekoRay with advanced core integrations. **(Recommended)**
* [Happ](https://www.happ.su/main) — Cross-platform desktop client.
* [v2RayTun](https://v2raytun.com/) — Fast and secure client powered by Xray Core.
* [v2rayN](https://github.com/2dust/v2rayN) — Advanced configurable GUI client for Windows.
* [FlClash](https://github.com/chen08209/FlClash) — Lightweight multi-platform interface.
* [Karing](https://github.com/KaringX/karing)
* [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)
* ~~[NekoRay](https://github.com/MatsuriDayo/nekoray)~~ *(Deprecated, use Throne)*
</details>

<details>
<summary><b>🤖 Android</b></summary>

* [v2RayTun](https://v2raytun.com/) — High-speed client powered by Xray Core.
* [FlClash](https://github.com/chen08209/FlClash) — Multi-platform interface.
* [Incy](https://incy.cc/) — Lightweight mobile client with single-tap imports.
* [Happ](https://www.happ.su/main) — Proxy utility for structured server management.
* [Exclave](https://github.com/ExclaveNetwork/Exclave) — Modern and maintained NekoBox derivative.
* [Sing-box](https://github.com/SagerNet/sing-box) — Clean official universal proxy core.
* [Hiddify App](https://github.com/hiddify/hiddify-app) — Multi-protocol client.
* [v2rayNG](https://github.com/2dust/v2rayNG) — Classic stable Xray client.
* [Karing](https://github.com/KaringX/karing)
* [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)
* ~~[NekoBox For Android](https://github.com/MatsuriDayo/NekoBoxForAndroid)~~ *(Deprecated)*
</details>

<details>
<summary><b>🍏 iOS</b></summary>

* [v2RayTun](https://v2raytun.com/) — Fast and secure iOS client.
* [Incy](https://incy.cc/) — Modern client on the App Store.
* [Happ](https://www.happ.su/main) — Convenient proxy utility.
* [Karing](https://apps.apple.com/us/app/karing/id6472431552)
* [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968)
* [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)
* [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475)
* [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)
</details>

[↑ Back to top](#top)

<a name="tools"></a>

## 🧰 Reference and related projects

[JSON-YAML-AI](https://github.com/JINXPIL/json-yaml-ai)

<details>
<summary><b>🚦 Routing Logic Breakdown</b></summary>

| 🔴 BLOCK | 🟢 DIRECT | 🔵 PROXY |
| --- | --- | --- |
| BlockSites | DirectSites | ProxySites |

[INCY](./INCY/DEFAULT.json) · [Happ](./HAPP/DEFAULT.json) · [Mihomo](./MIHOMO/routing.yaml)

</details>

<details>
<summary><b>🛡️ DNS Architecture</b></summary>

Check DomesticDNS for direct connections and RemoteDNS for remote ones. In YAML check the dns section. The choice depends on the client and profile.

[Yandex DNS](https://dns.yandex.ru/) · [Cloudflare](https://developers.cloudflare.com/1.1.1.1/) · [Google](https://developers.google.com/speed/public-dns/)

</details>

<details>
<summary><b>🤝 Alternative Routing Databases</b></summary>

[Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing)

</details>

<details>
<summary><b>🖥️ Server Infrastructure: xui-bootstrap</b></summary>

[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)

</details>

<details>
<summary><b>🛡️ DPI Bypass & Deep Packet Inspection Tools</b></summary>

[Zapret](https://github.com/bol-van/zapret) · [Zapret2](https://github.com/bol-van/zapret2) · [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) · [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) · [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy)

</details>

<details>
<summary><b>🌐 Whitelist Circumvention (TURN & WebRTC Tunneling)</b></summary>

[csqtt](https://github.com/amurcanov/csqtt) · [olcrtc](https://github.com/openlibrecommunity/olcrtc) · [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) · [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android)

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

<details>
<summary><b>Which file should I use for FlClash?</b></summary>

Choose YAML with TUN for mobile or desktop and YAML without TUN for a router. Review the file before importing.

</details>

<details>
<summary><b>Where are the built-in subscriptions?</b></summary>

Add your own sources manually. Save their URLs before updating.

</details>

<a name="changes"></a>

## Updates and data

**Before updating**, export important documents to files. Install over the existing app. Uninstalling or clearing site data can erase local drafts and history.

**Package not published yet?** Files appear as builds finish. Check the OS, processor and file extension in the [release](https://github.com/JINXPIL/flclash-converter/releases/latest). If your file is missing, check the [build status](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) and try again later.

**Privacy.** The browser parses text locally. Update checks contact GitHub. Downloads and node tests contact the relevant servers. Country lookup sends the node address to GeoJS. Remove keys, private links and QR codes from bug reports.

[JINXPIL](https://github.com/JINXPIL) · [Release history](https://github.com/JINXPIL/flclash-converter/releases) · [Release guide](./RELEASING.md)

<p align="center">
<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-544500?style=flat-square" alt="JavaScript"> <img src="https://img.shields.io/badge/JSON-263244?style=flat-square" alt="JSON"> <img src="https://img.shields.io/badge/YAML-CB171E?style=flat-square" alt="YAML">
</p>

<a name="stars"></a>

## ⭐ Star history

[![Star history](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Back to top](#top)
