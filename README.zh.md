<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md"><b>🇨🇳 简体中文</b></a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder v17.19.5 ULTRA</h1>

<p align="center">
  Network Builder 可将链接、文件和订阅转换为适用于 FlClash 等客户端的配置。你可以直接在浏览器中检查和编辑结果。
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/%E5%9C%A8%E6%B5%8F%E8%A7%88%E5%99%A8%E4%B8%AD%E6%89%93%E5%BC%80-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="在浏览器中打开"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD%E7%89%88%E6%9C%AC-263244?style=for-the-badge&logo=github&logoColor=white" alt="下载版本"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=zh-CN"><img src="https://img.shields.io/badge/%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE-08795C?style=for-the-badge&logo=github&logoColor=white" alt="安装配置"></a>
</p>

### 应用安装

[Network Builder ↗](https://jinxpil.github.io/flclash-converter/) · [INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) · **[下载应用](https://github.com/JINXPIL/flclash-converter/releases/latest)**

| Web / PWA | Android | Windows x64 · ARM64 · x86 | Linux x64 · ARM64 | macOS Intel · Apple Silicon |
|---|---|---|---|---|
| Network Builder | APK | EXE · MSI | DEB · AppImage (x64) | DMG |
| INCY Tool | APK | EXE · MSI | DEB · AppImage (x64) | DMG |

**Docker · AMD64 / ARM64**

在项目目录中运行 `docker compose up -d --build --wait`，然后打开 [localhost:8080](http://localhost:8080/)。

打开相应的网页版，在浏览器菜单中选择“安装应用”或“添加到主屏幕”。首次打开需要联网。


<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=%E7%89%88%E6%9C%AC" alt="版本"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=%E4%B8%8B%E8%BD%BD%E6%AC%A1%E6%95%B0" alt="下载次数"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=%E6%98%9F%E6%A0%87" alt="星标"></a><br>
  <a href="https://jinxpil.github.io/flclash-converter/">Network Builder</a> · <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html">INCY Config Tool</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-CN">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-CN">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">所有版本</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">报告问题</a>
</p>

<p align="center">
  <a href="#start"><b>快速上手</b></a> · <a href="#profiles"><b>配置</b></a> · <a href="#formats"><b>格式</b></a> · <a href="#clients"><b>客户端</b></a> · <a href="#faq"><b>常见问题</b></a> · <a href="#changes"><b>更新内容</b></a> · <a href="#tools"><b>工具与参考资料</b></a>
</p>
**标签页** 可编辑 JSON、YAML 和文本。**应用** 确认后将当前文档传回主编辑器。**☰** 显示全部命令，**⚙** 设置备份、工具栏、系统主题与节能模式。Ctrl+F 查找替换，Ctrl+G 跳转行，Ctrl+Enter 检查语法。标签页默认在本地明文保存，请单独导出重要文件。Android 支持分享文本和文件。


### 📱 Android 8 及以上版本

切换到**电脑版**后，从左侧选择面板。宽屏下，面板与编辑器并排显示。点击**代码**可收起面板。Builder 的**自动换行**只改变显示方式。编辑器也可以单独全屏。保存更改后，点击 **更新** 并在 Android 中确认安装。低于 17.15 的版本需先手动覆盖安装新版 APK。

点击百分比或 **Aa**，选择**桌面版网站**可将宽页面适配屏幕。可分别调整界面和字号，或选择**适应宽度**。

从 17.17 起，桌面端的**更新**会检查 GitHub Releases。请保存后再确认。程序将比对 GitHub 提供的 SHA-256 并打开 MSI、DMG 或 DEB。请在系统中完成安装。AppImage 会打开新文件所在的文件夹。

从 17.18.0 起，Windows 便携版确认后会原地替换已验证的 EXE 并重启。从 17.17.x 升级需手动下载一次 EXE。文件名不变，请在应用内查看版本。

从 17.17.1 起，Android 和桌面应用会在本地保存输入和草稿，并在更新前确认保存成功。请直接覆盖安装，不要卸载或清除数据。使用 17.17 时，请先导出重要文档。

**[下载 Android 版](https://github.com/JINXPIL/flclash-converter/releases/latest)** · `Network-Builder-17.19.5.apk`

17.11 版会与 17.05 版并存。切换前请在旧应用中备份数据。数据不会自动迁移。

如果发布版本未附带 APK，请使用网页版。

<a name="start"></a>

## 🚀 快速上手

将文件拖入输入框，或粘贴链接，每行一个。如果输入的是仓库根目录链接，请填写分支和文件路径。

| 你想做什么？ | 链接处理方式 | 结果 |
| --- | --- | --- |
| 筛选并编辑节点 | **下载并提取节点**<br>► 识别并添加节点 | 获得可测试、排序和导出的节点列表 |
| 保留订阅以便更新 | **将订阅添加到配置**<br>► 添加订阅 | 将来源网址写入 YAML。请使用内置的 FlClash 模板。 |

点击输入框下方的按钮，查看导入报告，选择导出格式并在下载前检查结果。

<details>
<summary><b>分支和文件路径</b></summary>

如果粘贴的是仓库根目录链接，请分别填写分支和文件路径。以下示例使用 main 分支中 configs 文件夹内的文件。

- 分支 → `main`
- 相对仓库根目录的文件路径 → `configs/list.txt`

如果有文件直链，请直接粘贴完整链接。

</details>

<details>
<summary><b>界面截图</b></summary>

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

## 📲 配置与指南

在 INCY 和 Happ 安装页面顶部选择语言。二维码和分享链接会保留所选语言和应用。

| 平台 | 操作 |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-CN) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-CN) |
| Throne | [Throne · 配置与指南](./Throne/Throne.zh.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| 配置编辑器 | [编辑 INCY 或 Happ 配置](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**手机** — 请选择应用。如果应用未打开，请点击安装页面上的按钮。

在 Windows 上，请复制配置并粘贴到所选应用中。

<details>
<summary><b>复制配置或文件链接</b></summary>

**INCY**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-CN
```

**Happ**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-CN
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
<summary><b>安装详情</b></summary>

<p align="center">
  <img src="media/install-page.png" alt="配置安装页面" width="280">
</p>

* 🔀 **INCY / Happ 切换：** 自动记住您的选择。也可以直接在链接中指定应用 —— `install.html?app=incy` 或 `install.html?app=happ`。
* 📱 **手机扫码：** 在电脑上二维码直接显示 —— 用手机相机扫描即可打开页面，随后自动启动应用。点击二维码可全屏显示。*（配置链接本身有数十 KB，无法放入二维码，因此二维码中存放的是页面地址。）*
* 🚀 **手机端自动启动：** 若链接中已指定应用，页面在加载配置后会自动打开它。未能打开时，会显示带有客户端下载链接的提示。
* 🌐 **双数据源：** 同时从 GitHub 与 jsDelivr 镜像并行加载配置，优先使用最新的 GitHub 版本。
* 💾 **无需 GitHub 也能用：** 最近一次下载的版本会缓存在设备上，GitHub 无法访问时自动使用。
* 🏷️ **安装内容一目了然：** 直接从配置链接中读取配置名称与更新日期。
* 💻 **Windows 电脑通过剪贴板导入：** 完整的配置链接超出了 Windows 向应用传递的长度上限，因此按钮会复制配置，页面会提示在应用中粘贴的位置。手机端依然一键完成。也可通过「复制」按钮和文本框获取完整链接手动导入。
* 🔒 **零依赖：** 单个 HTML 文件，无外部库（自带二维码生成器），并启用严格的 CSP —— 页面只下载配置，不会向任何地方发送数据。

</details>

<details>
<summary><b>🔮 INCY Config Tool (终极 PWA 环境)</b></summary>

除了全局配置转换器，本项目还提供**专为移动设备设计的独立离线开发环境 (IDE)**，用于随时随地精准修改 `incy://` 和 `happ://` 路由配置文件。

* 📱 **零依赖与渐进式应用 (PWA)：** 单文件架构，无外部第三方依赖。支持 100% 离线运行，可添加至手机主屏幕作为原生应用使用。
* 🪄 **INCY-MINI 紧凑封装：** 独家 URL 压缩算法（压缩率达 5 倍以上），可突破 Telegram/WhatsApp 等即时通信软件的长消息限制并支持自动解压。
* 🚀 **深度链接直接拉起：** 一键直接将修改后的规则配置应用到客户端。
* 🧠 **移动智能编辑器：** 智能自动缩进、实时 JSON 语法错误定位并自动滚动、撤销重做支持、格式管理与历史修改快照。

👉 **[立即打开 INCY Config Tool](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)**

</details>

<details>
<summary><b>🎯 官方精选预设</b></summary>

<table width="100%">
<thead><tr><th align="left">平台</th><th align="left">配置类型</th><th align="left">导入链接</th></tr></thead>
<tbody>
<tr>
  <td>👑 <b>Throne</b><br><i>(桌面客户端)</i></td>
  <td>智能分流（本地服务与银行直连，受限资源走代理），内置去广告规则。</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/Throne/Throne_INSTALL.DEEPLINK">Throne · Deep Link</a><br>
    <a href="./Throne/Throne.zh.md">📄 查看说明文档</a>
  </td>
</tr>
<tr>
  <td>📱 <b>Happ (分流路由)</b></td>
  <td>优化路由规则，集成去广告。</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-CN">⚡ 一键快速安装</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/HAPP/DEFAULT.json">📄 查看 JSON 源码</a>
  </td>
</tr>
<tr>
  <td>📱 <b>INCY (分流路由)</b></td>
  <td>优化路由规则，集成去广告。</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-CN">⚡ 一键快速安装</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/INCY/DEFAULT.json">📄 查看 JSON 源码</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(VPS 路由规则)</i></td>
  <td>标准直连、代理、阻断规则块，适用于 VPS 服务端部署。</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/refs/heads/main/MIHOMO/routing.yaml">⚡ 复制 RAW (routing.yaml)</a><br>
    <a href="https://github.com/JINXPIL/flclash-converter/blob/main/MIHOMO/routing.yaml">📄 查看文件</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(完整配置)</i></td>
  <td>v79.0 Ultimate（深度防 DPI 探测，严格 TLS 规范）。</td>
  <td><a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/ULTIMATE.yml">🔗 导入 YML 完整配置</a></td>
</tr>
</tbody>
</table>

</details>

[↑ 返回顶部](#top)

<a name="formats"></a>

## 📂 支持的输入格式

- **文件链接** · GitHub, GitLab, Codeberg, Gitea, SourceHut, Bitbucket
- **其他来源** · GitHub Gist, Pastebin, Rentry, Dropbox
- **文件和文本** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

| 协议 | 链接前缀 |
| --- | --- |
| VLESS / VMess | `vless://` · `vmess://` |
| Trojan | `trojan://` |
| Hysteria2 | `hysteria2://` · `hy2://` |
| Shadowsocks / ShadowsocksR | `ss://` · `ssr://` |

<a name="faq"></a>

## 💡 常见问题

<details>
<summary><b>为什么链接无法加载？</b></summary>

每个远程文件最大为 12 MB，下载超时时间为 15 秒。如果浏览器因 CORS 限制而阻止请求，请手动下载文件并在应用中打开。

</details>

<details>
<summary><b>为什么导入的节点比文件中的少？</b></summary>

协议、服务器和端口都相同的节点会被视为重复项。预览仅显示前 300 张卡片，列表本身不会因此被截断。

</details>

<details>
<summary><b>节点测试没有响应怎么办？</b></summary>

部分服务器不会响应浏览器请求。删除前请在客户端中测试该节点。

</details>

<details>
<summary><b>FlClash 应该选哪个文件？</b></summary>

手机或电脑请选择启用 TUN 的 YAML，路由器请选择禁用 TUN 的 YAML。导入前请检查文件内容。

</details>

<details>
<summary><b>内置订阅去哪了？</b></summary>

从 17.09 版起，请手动添加需要的来源。升级前请保存订阅地址。

</details>

<details>
<summary><b>数据与网络请求</b></summary>

数据在浏览器中解析。页面会加载外部依赖并通过 GitHub 检查版本。下载和节点测试会连接相应的服务器。识别国家或地区时，节点地址会发送至 GeoJS。请勿公开私人链接、二维码和日志。

</details>

[↑ 返回顶部](#top)

<a name="changes"></a>

## ✨ v17.11 更新内容

- APK 内置离线 YAML 解析和二维码生成功能。下载订阅需要联网并使用 HTTPS。请用 Android 系统文件选择器打开和保存文件。
- 可通过 GitHub Actions 生成 INCY Tool 桌面预览版。它是一个独立的应用。

[所有版本](https://github.com/JINXPIL/flclash-converter/releases)

### 📦 发布文件

在 **Assets** 中下载所需的 HTML 文件并用浏览器打开。ZIP 包含三个页面、配置、六种语言的 README 和 Throne 指南。

- `Network-Builder-17.19.5.html` · Network Builder
- `INCY_Tool.html` · INCY Config Tool
- `install.html` · INCY / Happ
- `Network-Builder-v17.19.5.zip` · HTML + JSON + YAML + README

也可以单独下载 JSON 配置、DEEPLINK 文件、Mihomo 配置和 Tauri 源码压缩包。校验值见 `SHA256SUMS.txt`。仅当本版本提供了安装包时，才会附加安装包。

[发布指南 (RU)](./RELEASING.md)

<a name="clients"></a>

## 📱 客户端

<details>
<summary><b>💻 桌面端 (Win/Mac/Linux)</b></summary>

* [Throne](https://github.com/throneproj/Throne) — 👑 NekoRay 的现代化跨平台继承者。 **(推荐)**
* [Happ](https://www.happ.su/main) — 跨平台桌面客户端。
* [v2RayTun](https://v2raytun.com/) — 基于 Xray 核心的高速客户端。
* [v2rayN](https://github.com/2dust/v2rayN) — Windows 端老牌客户端。
* [FlClash](https://github.com/chen08209/FlClash) — 轻量跨平台客户端。
* [Karing](https://github.com/KaringX/karing)
* [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)
* ~~[NekoRay](https://github.com/MatsuriDayo/nekoray)~~ *(已弃用)*
</details>

<details>
<summary><b>🤖 Android 安卓端</b></summary>

* [v2RayTun](https://v2raytun.com/) — 基于 Xray 内核的高速客户端。
* [FlClash](https://github.com/chen08209/FlClash) — 跨平台客户端。
* [Incy](https://incy.cc/) — 极速导入的移动客户端。
* [Happ](https://www.happ.su/main) — 代理管理工具。
* [Exclave](https://github.com/ExclaveNetwork/Exclave) — 维护活跃的 NekoBox 现代分支。
* [Sing-box](https://github.com/SagerNet/sing-box) — 官方纯净内核。
* [Hiddify App](https://github.com/hiddify/hiddify-app) — 通用多协议客户端。
* [v2rayNG](https://github.com/2dust/v2rayNG) — 稳定老牌工具。
* [Karing](https://github.com/KaringX/karing)
* [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)
* ~~[NekoBox For Android](https://github.com/MatsuriDayo/NekoBoxForAndroid)~~ *(已弃用)*
</details>

<details>
<summary><b>🍏 iOS 端</b></summary>

* [v2RayTun](https://v2raytun.com/) — iOS 高速安全客户端。
* [Incy](https://incy.cc/) — App Store 上架客户端。
* [Happ](https://www.happ.su/main) — 便捷代理工具。
* [Karing](https://apps.apple.com/us/app/karing/id6472431552)
* [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968)
* [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)
* [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475)
* [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)
</details>

[↑ 返回顶部](#top)

<a name="tools"></a>

## 🧰 工具与参考资料

<p align="center">
  🛠️ <b>作者项目生态系统：</b><br>
  🚀 <a href="https://github.com/JINXPIL/xui-bootstrap"><b>xui-bootstrap</b></a> — <i>1分钟在纯净VPS上一键自动化部署 3x-ui + VLESS Reality + BBR + 防泄漏</i><br>
  🤖 <a href="https://github.com/JINXPIL/json-yaml-ai"><b>JSON-YAML-AI</b></a> — <i>智能代理网络配置分析器与校验工具</i>
</p>

<details>
<summary><b>🚦 分流策略逻辑</b></summary>

<table width="100%">
<tbody>
<tr>
  <td>🔴 <b>BLOCK (阻断)</b></td>
  <td>广告联盟、数据分析追踪、遥测服务（节约服务器流量与设备功耗）。</td>
</tr>
<tr>
  <td>🟢 <b>DIRECT (直连)</b></td>
  <td>本地运营商、本土政务系统、本地银行应用（极低延迟，避免风控）。</td>
</tr>
<tr>
  <td>🔵 <b>PROXY (代理)</b></td>
  <td>YouTube, Instagram, ChatGPT, 国际 CDN 及所有境外受限流量。</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🛡️ DNS 架构</b></summary>

<table width="100%">
<thead><tr><th align="center">流向</th><th align="left">上游 DNS</th><th align="left">设计目的</th></tr></thead>
<tbody>
<tr>
  <td align="center">🏠 <b>DIRECT (本地)</b></td>
  <td><a href="https://dns.yandex.ru/">Yandex DNS</a> <code>77.88.8.8</code></td>
  <td>本地资源毫秒级解析，极低延迟，无需开启 VPN 即可生效。</td>
</tr>
<tr>
  <td align="center">🌍 <b>PROXY (国际)</b></td>
  <td><a href="https://developers.cloudflare.com/1.1.1.1/">Cloudflare</a> / <a href="https://developers.google.com/speed/public-dns/">Google</a></td>
  <td>远端安全解析代理流量，彻底防范本地运营商 DNS 污染与劫持。</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🤝 社区开源分流规则集推荐</b></summary>

* [Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing) — 由 *hydraponique* 维护的高质量分流规则仓库，持续适配 **INCY, HAPP** 及 **Clash Meta**。

</details>

<details>
<summary><b>🖥️ 服务器基础设施：xui-bootstrap</b></summary>

需要为我们的配置和客户端自建专属服务器？一键自动化部署节点：

* 🚀 **[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)** — 适用于纯净 VPS（Ubuntu 22.04 / 24.04、Debian 11 / 12）的 **3x-ui** 面板 60 秒一键自动化部署脚本。
  * **Reality 与 Self-steal 伪装：** 自动检测目标伪装域名的 TLS 1.3 + H2 支持并匹配 ASN。
  * **高速网络优化：** 深度优化 `sysctl`，启用 **BBR + fq** 拥塞控制算法及 MTU 探测。
  * **安全防护：** 隔离 Web 面板端口（默认仅允许 SSH 隧道访问），集成 UFW 防火墙与 Fail2ban 防暴力破解。
  * **防泄漏路由：** 在 Xray 核心层面阻断俄罗斯域名及网段（`geoip:ru`），杜绝回源泄漏风险。

</details>

<details>
<summary><b>🛡️ 深度包检测 (DPI) 绕过工具</b></summary>

* [Zapret](https://github.com/bol-van/zapret) — 系统级强大的 DPI 深度对抗工具。
* [Zapret2](https://github.com/bol-van/zapret2) — 由 `bol-van` 研发的全新实验分支。
* [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) — 针对主流特定服务的预设绕过脚本。
* [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) — Windows 端经典本地工具。
* [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) — 基于 WebSocket 的 Telegram 专用代理穿透工具。

</details>

<details>
<summary><b>🌐 极严白名单穿透工具 (TURN 与 WebRTC 隧道)</b></summary>

* [csqtt](https://github.com/amurcanov/csqtt) — 将任意网络流量伪装成正常音视频会议媒体流（TURN/RTP）的高性能隧道工具。
* [olcrtc](https://github.com/openlibrecommunity/olcrtc) — 基于 TCP-over-WebRTC 的加密隧道，模拟加入大型会议服务。
* [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) — 通过受信任白名单视频会议的 TURN 中继节点转发 WireGuard / Hysteria 流量。
* [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android) — 原生 Android 客户端 (WDTT)，通过白名单媒体中继中转 WireGuard。

</details>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-544500?style=flat-square" alt="JavaScript"> <img src="https://img.shields.io/badge/JSON-263244?style=flat-square" alt="JSON"> <img src="https://img.shields.io/badge/YAML-CB171E?style=flat-square" alt="YAML">
</p>

### ⭐ 赞助与支持

**如果 Network Builder ULTRA、INCY Tool 或分流规则对您有所帮助，请在 GitHub 为本项目点亮一颗星！** :star2:

[![Star History Chart](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ 返回顶部](#top)
