<a name="top"></a>

<p align="center">
  <a href="./README.en.md"><b>🇺🇸 English</b></a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder v17.19.5 ULTRA</h1>

<p align="center">
  Network Builder turns links, files and subscriptions into configurations for FlClash and other clients. Review and edit the result in your browser.
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/Open%20in%20browser-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open in browser"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/Download%20release-263244?style=for-the-badge&logo=github&logoColor=white" alt="Download release"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=en"><img src="https://img.shields.io/badge/Install%20profile-08795C?style=for-the-badge&logo=github&logoColor=white" alt="Install profile"></a>
</p>

### Apps and installation

[Network Builder ↗](https://jinxpil.github.io/flclash-converter/) · [INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) · **[Download builds](https://github.com/JINXPIL/flclash-converter/releases/latest)**

| Web / PWA | Android | Windows x64 · ARM64 · x86 | Linux x64 · ARM64 | macOS Intel · Apple Silicon |
|---|---|---|---|---|
| Network Builder | APK | EXE · MSI | DEB · AppImage (x64) | DMG |
| INCY Tool | APK | EXE · MSI | DEB · AppImage (x64) | DMG |

**Docker · AMD64 / ARM64**

Run `docker compose up -d --build --wait` in the project folder, then open [localhost:8080](http://localhost:8080/).

Open either web app and choose Install app or Add to Home Screen in your browser. Go online for the first visit.


<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=Release" alt="Release"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=Downloads" alt="Downloads"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=Stars" alt="Stars"></a><br>
  <a href="https://jinxpil.github.io/flclash-converter/">Network Builder</a> · <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html">INCY Config Tool</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=en">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=en">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">All releases</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">Report a bug</a>
</p>

<p align="center">
  <a href="#start"><b>Quick start</b></a> · <a href="#profiles"><b>Profiles</b></a> · <a href="#formats"><b>Formats</b></a> · <a href="#clients"><b>Clients</b></a> · <a href="#faq"><b>FAQ</b></a> · <a href="#changes"><b>What’s new</b></a> · <a href="#tools"><b>Tools and reference</b></a>
</p>
**Tabs** beside Versions opens the JSON, YAML and text editor. **From editor** copies the current configuration. **Apply** replaces the main text after confirmation. Use **☰** for commands and **⚙** for toolbar settings, backups, device theme and low resource mode. Ctrl+F finds and replaces, Ctrl+G jumps to a line, Ctrl+Enter checks syntax. Select the version for release notes. Open tabs are stored locally without encryption by default. Export important files separately. Android accepts shared text and files.


### 📱 Android 8 or later

In **Desktop mode**, select a panel on the left. Wide screens show it beside the editor. Tap **Code** to hide it. Builder’s **Wrap** changes only how long lines appear. **Fullscreen** expands the editor. Save your changes, tap **Update** and confirm in Android. For versions before 17.15, install the new APK manually over the old version first.

Click the percentage or **Aa**. **Desktop site** fits a wide page to the screen. Adjust interface and font separately or choose **Fit width**.

From 17.17, desktop **Update** checks GitHub Releases. Save your work before confirming. The app verifies SHA-256 against GitHub and opens MSI, DMG or DEB. Finish installation in the system. AppImage opens the folder with the new file.

From 17.18.0, portable Windows apps replace the verified EXE in place after confirmation and restart. Download the EXE manually once if upgrading from 17.17.x. The filename stays the same, so check the version in the app.

Starting with 17.17.1, Android and desktop apps store the current input and draft locally and check that saving succeeds before updating. Install over the previous version without uninstalling or clearing app data. On 17.17, export important documents first.

**[Download for Android](https://github.com/JINXPIL/flclash-converter/releases/latest)** · `Network-Builder-17.19.5.apk`

Version 17.11 installs alongside the 17.05 APK. Back up your data in the old app before switching. Data is not migrated automatically.

If no APK is attached to the release, use the web version.

<a name="start"></a>

## 🚀 Quick start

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

<a name="profiles"></a>

## 📲 Profiles and guides

Choose a language at the top of the INCY and Happ installation page. The QR code and Share button keep the selected language and app.

| Platform | Action |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=en) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=en) |
| Throne | [Throne · Profiles and guides](./Throne/Throne.en.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| Profile editor | [Edit an INCY or Happ profile](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**Mobile** — Choose your app. If it does not open, use the button on the installation page.

On Windows, copy the profile and paste it into your app.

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

<details>
<summary><b>Installation details</b></summary>

<p align="center">
  <img src="media/install-page.png" alt="Profile install page" width="280">
</p>

* 🔀 **INCY / Happ Switch:** Your choice is remembered. The app can be preselected right in the link — `install.html?app=incy` or `install.html?app=happ`.
* 📱 **QR Code for Phones:** On desktop the code is shown right away — point your phone camera at it, the page opens and then launches the app. Tap the code to show it full screen. *(The config link itself weighs tens of kilobytes and does not fit into a QR code, so the code carries the page address instead.)*
* 🚀 **Auto-Launch on Mobile:** If the app is specified in the link, the page opens it automatically once the profile is loaded. If nothing happens, a hint with a link to install the client appears.
* 🌐 **Two Sources:** The profile is fetched in parallel from GitHub and the jsDelivr mirror, with GitHub preferred as the freshest.
* 💾 **Works Without GitHub:** The last downloaded version is cached on the device and used when GitHub is unreachable.
* 🏷️ **See What You Install:** The profile name and update date are read straight from the config link.
* 💻 **On Windows PCs — via clipboard:** The full profile link is longer than Windows can pass to an app, so the button copies the profile and the page shows where to paste it in the app. On phones it is still one tap. The full link is also available via “Copy” and a field for manual import.
* 🔒 **Zero-Dependency:** A single HTML file with no external libraries (custom QR generator) and a strict CSP — the page only downloads the profile and never sends anything anywhere.

</details>

<details>
<summary><b>🔮 INCY Config Tool (Ultimate PWA)</b></summary>

In addition to the global converter, the project includes a **dedicated offline IDE for mobile devices**, designed for precision editing of `incy://` and `happ://` routing profiles on the go.

* 📱 **Zero-Dependency & PWA:** Self-contained in a single file without external dependencies. Works 100% offline (can be installed on mobile home screens as a native PWA).
* 🪄 **INCY-MINI Wrapper:** Proprietary URL compression algorithm (5x+ ratio) to overcome Telegram/WhatsApp message length limits with auto-unpacking.
* 🚀 **Direct Deep-Link:** Launch modified profiles directly into supported client applications with a single tap.
* 🧠 **Mobile Smart Editor:** Smart auto-indentation, real-time JSON syntax error locator with auto-scroll, undo history manager, format selector, and revision logging.

👉 **[Launch INCY Config Tool](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)**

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
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/refs/heads/main/MIHOMO/routing.yaml">⚡ Copy RAW (routing.yaml)</a><br>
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

[↑ Back to top](#top)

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

In version 17.09, add the sources you need manually. Save their URLs before upgrading.

</details>

<details>
<summary><b>Data and network requests</b></summary>

Parsing runs in the browser. The page loads external dependencies and checks versions on GitHub. Downloads and node tests contact the relevant servers. Country detection sends node addresses to GeoJS. Keep private links, QR codes and logs out of public posts.

</details>

[↑ Back to top](#top)

<a name="changes"></a>

## ✨ What changed in v17.11

- The APK includes offline YAML parsing and QR generation. Subscription downloads require internet access and HTTPS. Use the Android system picker to open and save files.
- Desktop previews for INCY Tool are available through GitHub Actions. INCY Tool is a separate app.

[All releases](https://github.com/JINXPIL/flclash-converter/releases)

### 📦 Release files

To run a page in your browser, download its HTML file under **Assets**. The ZIP contains all three pages, profiles, six READMEs and Throne guides.

- `Network-Builder-17.19.5.html` · Network Builder
- `INCY_Tool.html` · INCY Config Tool
- `install.html` · INCY / Happ
- `Network-Builder-v17.19.5.zip` · HTML + JSON + YAML + README

JSON profiles, DEEPLINK files, Mihomo configurations and the Tauri source archive are also available separately. See `SHA256SUMS.txt` for checksums. Installers are included only when supplied for that version.

[Release guide (RU)](./RELEASING.md)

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

## 🧰 Tools and reference

<p align="center">
  🛠️ <b>Author's Project Ecosystem:</b><br>
  🚀 <a href="https://github.com/JINXPIL/xui-bootstrap"><b>xui-bootstrap</b></a> — <i>Automated 3x-ui + VLESS Reality + BBR + Anti-Leak deployment on clean VPS in 1 minute</i><br>
  🤖 <a href="https://github.com/JINXPIL/json-yaml-ai"><b>JSON-YAML-AI</b></a> — <i>Intelligent analyzer and validator for proxy network configurations</i>
</p>

<details>
<summary><b>🚦 Routing Logic Breakdown</b></summary>

Engineered split-tunneling architecture to ensure low latency for trusted services while tunneling restricted destinations:

<table width="100%">
<tbody>
<tr>
  <td>🔴 <b>BLOCK</b></td>
  <td>Ad networks, analytics beacons, telemetry endpoints (conserving bandwidth and device resources).</td>
</tr>
<tr>
  <td>🟢 <b>DIRECT</b></td>
  <td>Local ISPs, regional government portals, domestic banking apps (minimal latency, no fraud flags).</td>
</tr>
<tr>
  <td>🔵 <b>PROXY</b></td>
  <td>YouTube, Instagram, ChatGPT, international CDNs, and restricted foreign traffic.</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🛡️ DNS Architecture</b></summary>

<table width="100%">
<thead><tr><th align="center">Destination</th><th align="left">Upstream DNS</th><th align="left">Purpose</th></tr></thead>
<tbody>
<tr>
  <td align="center">🏠 <b>DIRECT (Domestic)</b></td>
  <td><a href="https://dns.yandex.ru/">Yandex DNS</a> <code>77.88.8.8</code></td>
  <td>Fast local resolution, lowest latency, operational without active VPN tunnels.</td>
</tr>
<tr>
  <td align="center">🌍 <b>PROXY (International)</b></td>
  <td><a href="https://developers.cloudflare.com/1.1.1.1/">Cloudflare</a> / <a href="https://developers.google.com/speed/public-dns/">Google</a></td>
  <td>Secure remote resolution for tunneled traffic, mitigating local ISP DNS tampering.</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🤝 Alternative Routing Databases</b></summary>

Looking for alternative community-maintained split-tunneling rule sets:
* [Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing) — Maintained by *hydraponique* with regular updates for **INCY, HAPP**, and **Clash Meta**.

</details>

<details>
<summary><b>🖥️ Server Infrastructure: xui-bootstrap</b></summary>

Setting up your own server for our profiles and clients? Automate node deployment:

* 🚀 **[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)** — Complete automated deployment script for the **3x-ui** panel on clean VPS (Ubuntu 22.04 / 24.04, Debian 11 / 12) in 60 seconds.
  * **Reality & Self-steal:** Automated donor validation for TLS 1.3 + H2 and ASN matching.
  * **High-Speed Network:** `sysctl` tuning, **BBR + fq** congestion control activation, and MTU Probing.
  * **Security:** Web panel isolation (accessible via SSH tunnel), UFW firewall, and Fail2ban protection against brute-force.
  * **Anti-Leak:** Server-side blocking of Russian domains and subnets (`geoip:ru`) via Xray routing to prevent leaks.

</details>

<details>
<summary><b>🛡️ DPI Bypass & Deep Packet Inspection Tools</b></summary>

*When standard VPN protocols are intercepted or degraded by ISP DPI filters, utilize specialized packet manipulation solutions:*

* [Zapret](https://github.com/bol-van/zapret) — Low-level, high-flexibility packet manipulation engine for deep packet inspection bypass.
* [Zapret2](https://github.com/bol-van/zapret2) — Next-generation experimental branch by `bol-van`.
* [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) — Preconfigured service-specific bypass profiles.
* [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) — Established local DPI mitigation software for Windows.
* [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) — WebSocket-based transport proxy for Telegram traffic under severe connection throttling.

</details>

<details>
<summary><b>🌐 Whitelist Circumvention (TURN & WebRTC Tunneling)</b></summary>

*Architectures designed for zero-trust environments where ISP egress is strictly limited to domestic whitelist endpoints. These tools encapsulate arbitrary payloads (WireGuard, Hysteria, TCP) into legitimate media and conferencing streams (VK Calls, Yandex Telemost, WebRTC/SFU):*

* [csqtt](https://github.com/amurcanov/csqtt) — High-throughput server and Android client creating secure tunnels over TURN/RTP disguised as legitimate VoIP/video media.
* [olcrtc](https://github.com/openlibrecommunity/olcrtc) — Encrypted TCP-over-WebRTC tunnel disguising VPS connections as interactive WebRTC conferencing sessions.
* [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) — Server and client proxy forwarding WireGuard / Hysteria through trusted conference media relays (DTLS 1.2 over STUN).
* [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android) — Native Android client (WDTT) tunneling WireGuard connections through intermediate media relays.

</details>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-544500?style=flat-square" alt="JavaScript"> <img src="https://img.shields.io/badge/JSON-263244?style=flat-square" alt="JSON"> <img src="https://img.shields.io/badge/YAML-CB171E?style=flat-square" alt="YAML">
</p>

### ⭐ Support the Project

**If Network Builder ULTRA, INCY Tool, or our routing presets helped you, consider starring the repository!** :star2:

[![Star History Chart](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Back to top](#top)
