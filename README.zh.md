<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md"><b>🇨🇳 简体中文</b></a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder &amp; INCY Tool</h1>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/%E5%9C%A8%E6%B5%8F%E8%A7%88%E5%99%A8%E4%B8%AD%E6%89%93%E5%BC%80-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="在浏览器中打开"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD%E7%89%88%E6%9C%AC-263244?style=for-the-badge&logo=github&logoColor=white" alt="下载版本"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=zh-CN"><img src="https://img.shields.io/badge/%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE-08795C?style=for-the-badge&logo=github&logoColor=white" alt="安装配置"></a>
</p>

<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=%E7%89%88%E6%9C%AC" alt="版本"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=%E4%B8%8B%E8%BD%BD%E6%AC%A1%E6%95%B0" alt="下载次数"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=%E6%98%9F%E6%A0%87" alt="星标"></a>
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-CN">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-CN">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">所有版本</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">报告问题</a>
</p>

<p align="center">
  <a href="#profiles">配置</a> · <a href="#start">快速上手</a> · <a href="#editor">编辑文件</a> · <a href="#download">选择下载文件</a><br>
  <a href="#formats">格式</a> · <a href="#clients">客户端</a> · <a href="#faq">常见问题</a> · <a href="#changes">更新与数据</a> · <a href="#stars">⭐ 星标历史</a>
</p>

**想直接使用 JINXPIL 的现成配置？** 打开[配置页面](https://jinxpil.github.io/flclash-converter/install.html?lang=zh-CN)。如果要处理自己的文件或更改设置，请选择下方的编辑器。

| 在浏览器中打开 | 适用场景 |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | 合并链接或文件，检查节点列表，导出 FlClash YAML 或 Xray JSON。 |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | 打开 INCY 或 HAPP 配置，编辑 JSON 并保存为文件或链接。 |

### 工具之间有什么区别？

只换一次格式时，普通转换器就够了。如果多个文件的内容有重叠，**Network Builder** 可在导出前去重、测试延迟并预览结果。

文本编辑器可以修改 JSON。**INCY Tool** 还能解析配置链接，编辑后重新生成链接。两个工具负责准备文件，实际连接由 FlClash、INCY 或 Happ 等客户端完成。

节点是一条服务器记录。订阅是客户端获取节点列表的网址。配置文件定义客户端规则，单靠配置文件无法获得服务器访问权限。

<a name="profiles"></a>

## JINXPIL 预设在 INCY 和 Happ 中的作用

**预设是一组现成的客户端规则。** 订阅提供服务器列表，预设决定应用如何处理发往不同地址的请求。换手机或想在 INCY 和 Happ 中使用相同规则时，无需逐条输入地址。

| 变化 | 当前配置示例 |
| --- | --- |
| 局域网 | 例如，`localhost` 和 `home.arpa` 使用直连规则，便于访问本地管理面板。 |
| 过滤 | 规则会拦截部分广告域名。与网页内容共用地址的广告仍可能显示。 |
| DNS | 预设指定将网站名称解析为 IP 地址的服务，可能与原来的 DNS 设置不同。 |

**预设可选。** 如果有自定义规则或使用公司 DNS，请先保存当前配置并比较设置。遇到问题时恢复备份。预设不提供服务器，也不保证提速。

**导入前查看规则** · [INCY JSON](./INCY/DEFAULT.json) · [Happ JSON](./HAPP/DEFAULT.json)

### 为什么使用配置页面？

通过一个链接就能查看配置名称和日期、选择应用，并从电脑切换到手机。如果作者在原地址更新配置，重新打开页面即可，无需在聊天记录里找新附件。导入前请核对日期。

在 INCY 和 Happ 安装页面顶部选择语言。二维码和分享链接会保留所选语言和应用。

| 平台 | 操作 |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-CN) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-CN) |
| Throne | [Throne · 配置与指南](./Throne/Throne.zh.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| 配置编辑器 | [编辑 INCY 或 Happ 配置](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**分享** · 分享此页面的链接

**复制** · 复制配置链接以手动导入

**QR** · 请用手机相机扫码。手机会先打开此页面，再打开应用。二维码包含页面网址，请勿使用 INCY 或 Happ 内置的扫码功能。

**Windows** · 如果 Windows 无法打开长链接，绿色按钮会复制配置。请在应用中粘贴。

如果下载失败，将使用此设备上最后保存的副本。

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

[↑ 返回顶部](#top)

<a name="start"></a>

## 🚀 快速上手

### Network Builder

<a href="./media/builder-pc-zh-CN.png"><img src="./media/builder-pc-zh-CN.png" alt="Network Builder · 电脑" width="100%"></a>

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

### INCY Tool

<a href="./media/incy-pc-zh-CN.png"><img src="./media/incy-pc-zh-CN.png" alt="INCY Tool · 电脑" width="100%"></a>

将链接、Base64 或 JSON 粘贴到输入框并识别。核对名称，编辑后保存。在导出区选择 INCY 或 HAPP。给客户端使用时请复制完整链接。MINI 短链接仅适用于 INCY Tool。下载 JSON 可以保留备份。

<a name="editor"></a>

## 编辑文件

1. 在任一应用中选择 **标签页** → **打开**，选择 JSON、YAML 或文本文件。如果主编辑器中已有内容，选择 **从编辑器导入** 即可在新标签页中编辑副本。
2. 修改后选择 **检查**。在手机上，点 **☰** 查看更多命令。
3. **另存为** 会下载独立文件。选择 **应用** 并确认后，当前标签页的内容将替换主编辑器中的文本。

`Ctrl+F` 查找和替换 · `Ctrl+G` 跳转到行 · `Ctrl+Enter` 检查

要比较改动或恢复旧版本，请打开“标签页”旁的版本记录。

**编辑器设置** · 用 **Aa** 调整字号，用 **⚙** 设置工具栏和备份。可在主题菜单中选择 AMOLED 或 Frutiger Aero。

<details>
<summary><b>不含个人数据的示例</b></summary>

打开标签页，新建 JSON 文档并粘贴示例。将 Demo 改为其他名称，检查后另存一份。主文档保持不变。

```json
{
  "Name": "Demo"
}
```

</details>

### 缩放和手机操作

点击百分比或 **Aa**，选择**桌面版网站**可将宽页面适配屏幕。可分别调整界面和字号，或选择**适应宽度**。

在 Android 上使用“分享”发送文本或文件。点标签页上的 × 关闭，点标签栏旁的 ↶ 重新打开上次关闭的标签页。默认情况下，打开的文档未经加密保存在本机。

手机底部的 **Aa** 可调整字号、自动换行和行号。**⛶** 隐藏工具栏。键盘弹出时也可以用 **☰** 查看命令和文档。

<p align="center">
<a href="./media/builder-phone-zh-CN.png"><img src="./media/builder-phone-zh-CN.png" alt="Network Builder · 手机 · AMOLED" width="38%"></a>
<a href="./media/incy-phone-zh-CN.png"><img src="./media/incy-phone-zh-CN.png" alt="INCY Tool · 手机 · Frutiger Aero" width="38%"></a>
</p>

[↑ 返回顶部](#top)

<a name="download"></a>

## 选择下载文件

在 [Assets](https://github.com/JINXPIL/flclash-converter/releases/latest) 中按应用名称和平台选择文件。例如，Windows x64 的 INCY Tool 便携版文件名以 `INCY-Tool-` 开头，以 `-Windows-x64.exe` 结尾。

| 系统 | 文件 |
| --- | --- |
| Android 8+ | `.apk` · 每个应用一个 APK |
| Windows · x64, ARM64, x86 | `.msi` (安装版) · `.exe` (便携版) |
| Linux · x64, ARM64 | `.deb` · `.AppImage` (仅 x64) |
| macOS · Intel | `-macOS-x64.dmg` |
| macOS · Apple Silicon | `-macOS-arm64.dmg` |

**浏览器 / PWA** · 首次打开需要联网。如果浏览器支持，可在菜单中选择“安装应用”或“添加到主屏幕”。

**[Docker](./docker/README.md) · AMD64 / ARM64**

在项目目录中运行 `docker compose up -d --build --wait` → [localhost:8080](http://localhost:8080/)

<details>
<summary><b>安装与更新</b></summary>

从 17.17 起，桌面端的**更新**会检查 GitHub Releases。请保存后再确认。程序将比对 GitHub 提供的 SHA-256 并打开 MSI、DMG 或 DEB。请在系统中完成安装。AppImage 会打开新文件所在的文件夹。

从 17.18.0 起，Windows 便携版确认后会原地替换已验证的 EXE 并重启。从 17.17.x 升级需手动下载一次 EXE。文件名不变，请在应用内查看版本。

</details>

<details>
<summary><b>发布文件</b></summary>

在 **Assets** 中下载所需的 HTML 文件并用浏览器打开。ZIP 包含三个页面、配置、六种语言的 README 和 Throne 指南。

- `Network-Builder-X.Y.Z.html` · Network Builder
- `INCY_Tool.html` · INCY Tool
- `install.html` · INCY / Happ
- `Network-Builder-vX.Y.Z.zip` · HTML + JSON + YAML + README

也可以单独下载 JSON 配置、DEEPLINK 文件、Mihomo 配置和 Tauri 源码压缩包。校验值见 `SHA256SUMS.txt`。仅当本版本提供了安装包时，才会附加安装包。

[发布指南 (RU)](./RELEASING.md)

</details>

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

<a name="clients"></a>

<details>
<summary><b>客户端</b></summary>

**💻 桌面端 (Win/Mac/Linux)** · [Throne](https://github.com/throneproj/Throne) · [Happ](https://www.happ.su/main) · [v2RayTun](https://v2raytun.com/) · [v2rayN](https://github.com/2dust/v2rayN) · [FlClash](https://github.com/chen08209/FlClash) · [Karing](https://github.com/KaringX/karing) · [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)

**🤖 Android 安卓端** · [v2RayTun](https://v2raytun.com/) · [FlClash](https://github.com/chen08209/FlClash) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Exclave](https://github.com/ExclaveNetwork/Exclave) · [Sing-box](https://github.com/SagerNet/sing-box) · [Hiddify App](https://github.com/hiddify/hiddify-app) · [v2rayNG](https://github.com/2dust/v2rayNG) · [Karing](https://github.com/KaringX/karing) · [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)

**🍏 iOS 端** · [v2RayTun](https://v2raytun.com/) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Karing](https://apps.apple.com/us/app/karing/id6472431552) · [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968) · [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) · [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475) · [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)

</details>

[↑ 返回顶部](#top)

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

<a name="changes"></a>

## 更新与数据

**更新前**，请将重要文档导出为文件。直接覆盖安装。卸载应用或清除网站数据可能会删除本地草稿和历史记录。

**提示软件包尚未发布？** 文件会在各平台构建完成后陆续上传。请在[发布页](https://github.com/JINXPIL/flclash-converter/releases/latest)核对系统、架构和扩展名。如果找不到所需文件，请查看[构建状态](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml)，稍后再试。

**隐私。** 浏览器在本地解析文本。检查更新会访问 GitHub，下载和测试节点会连接相应服务器。查询国家或地区时会将节点地址发送至 GeoJS。报告问题前，请移除密钥、私人链接和二维码。

[JINXPIL](https://github.com/JINXPIL) · [历史版本](https://github.com/JINXPIL/flclash-converter/releases) · [发布指南](./RELEASING.md)

<a name="stars"></a>

## ⭐ 星标历史

[![星标历史](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ 返回顶部](#top)
