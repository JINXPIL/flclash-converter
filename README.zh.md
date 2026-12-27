[Русский](./README.md) · [English](./README.en.md) · [Español](./README.es.md) · **简体中文** · [繁體中文](./README.zh-TW.md) · [فارسی](./README.fa.md)

# Network Builder & INCY Tool

**[下载应用](https://github.com/JINXPIL/flclash-converter/releases/latest)** · [配置文件](https://jinxpil.github.io/flclash-converter/install.html?lang=zh-CN) · [报告问题](https://github.com/JINXPIL/flclash-converter/issues/new)

| 在浏览器中打开 | 适用场景 |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | 合并链接或文件，检查节点列表，导出 FlClash YAML 或 Xray JSON。 |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | 打开 INCY 或 HAPP 配置，编辑 JSON 并保存为文件或链接。 |

**Network Builder · 输入格式** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

## 编辑文件

1. 在任一应用中选择 **标签页** → **打开**，选择 JSON、YAML 或文本文件。如果主编辑器中已有内容，选择 **从编辑器导入** 即可在新标签页中编辑副本。
2. 修改后选择 **检查**。在手机上，点 **☰** 查看更多命令。
3. **另存为** 会下载独立文件。选择 **应用** 并确认后，当前标签页的内容将替换主编辑器中的文本。

`Ctrl+F` 查找和替换 · `Ctrl+G` 跳转到行 · `Ctrl+Enter` 检查

要比较改动或恢复旧版本，请打开“标签页”旁的版本记录。

**编辑器设置** · 用 **Aa** 调整字号，用 **⚙** 设置工具栏和备份。可在主题菜单中选择 AMOLED 或 Frutiger Aero。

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

## 更新与数据

**更新前**，请将重要文档导出为文件。直接覆盖安装。卸载应用或清除网站数据可能会删除本地草稿和历史记录。

**提示软件包尚未发布？** 文件会在各平台构建完成后陆续上传。请在[发布页](https://github.com/JINXPIL/flclash-converter/releases/latest)核对系统、架构和扩展名。如果找不到所需文件，请查看[构建状态](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml)，稍后再试。

**隐私。** 浏览器在本地解析文本。检查更新会访问 GitHub，下载和测试节点会连接相应服务器。查询国家或地区时会将节点地址发送至 GeoJS。报告问题前，请移除密钥、私人链接和二维码。

---

[JINXPIL](https://github.com/JINXPIL) · [历史版本](https://github.com/JINXPIL/flclash-converter/releases) · [发布指南](./RELEASING.md)
