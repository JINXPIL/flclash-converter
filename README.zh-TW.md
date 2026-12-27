[Русский](./README.md) · [English](./README.en.md) · [Español](./README.es.md) · [简体中文](./README.zh.md) · **繁體中文** · [فارسی](./README.fa.md)

# Network Builder & INCY Tool

**[下載應用程式](https://github.com/JINXPIL/flclash-converter/releases/latest)** · [設定檔](https://jinxpil.github.io/flclash-converter/install.html?lang=zh-TW) · [回報問題](https://github.com/JINXPIL/flclash-converter/issues/new)

| 在瀏覽器中開啟 | 適用情境 |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | 合併連結或檔案、檢查節點清單，匯出 FlClash YAML 或 Xray JSON。 |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | 開啟 INCY 或 HAPP 設定檔，編輯 JSON 並儲存為檔案或連結。 |

**Network Builder · 輸入格式** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

## 編輯檔案

1. 在任一應用程式中選擇 **分頁** → **開啟**，選取 JSON、YAML 或文字檔。若主編輯器已有內容，選擇 **從編輯器匯入** 即可在新分頁編輯副本。
2. 修改後選擇 **檢查**。在手機上點選 **☰** 查看更多指令。
3. **另存新檔** 會下載獨立檔案。選擇 **套用** 並確認後，目前分頁的內容會取代主編輯器中的文字。

`Ctrl+F` 尋找與取代 · `Ctrl+G` 跳至指定行 · `Ctrl+Enter` 檢查

若要比較變更或還原舊版本，請開啟「分頁」旁的版本記錄。

**編輯器設定** · 用 **Aa** 調整字級，用 **⚙** 設定工具列和備份。可在佈景主題選單中選擇 AMOLED 或 Frutiger Aero。

## 選擇下載檔案

在 [Assets](https://github.com/JINXPIL/flclash-converter/releases/latest) 依應用程式名稱和平台選取檔案。例如，Windows x64 的 INCY Tool 免安裝版檔名以 `INCY-Tool-` 開頭，以 `-Windows-x64.exe` 結尾。

| 系統 | 檔案 |
| --- | --- |
| Android 8+ | `.apk` · 每個應用程式一個 APK |
| Windows · x64, ARM64, x86 | `.msi` (安裝版) · `.exe` (免安裝版) |
| Linux · x64, ARM64 | `.deb` · `.AppImage` (僅限 x64) |
| macOS · Intel | `-macOS-x64.dmg` |
| macOS · Apple Silicon | `-macOS-arm64.dmg` |

**瀏覽器 / PWA** · 首次開啟需要連網。若瀏覽器支援，可在選單中選擇「安裝應用程式」或「加入主畫面」。

**[Docker](./docker/README.md) · AMD64 / ARM64**

在專案目錄中執行 `docker compose up -d --build --wait` → [localhost:8080](http://localhost:8080/)

## 更新與資料

**更新前**，請將重要文件匯出為檔案。直接覆蓋安裝。移除應用程式或清除網站資料可能會刪除本機草稿和歷程記錄。

**顯示套件尚未發布？** 各平台建置完成後會陸續上傳檔案。請在[發布頁面](https://github.com/JINXPIL/flclash-converter/releases/latest)核對系統、架構和副檔名。若找不到所需檔案，請查看[建置狀態](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml)，稍後再試。

**隱私。** 瀏覽器在本機解析文字。檢查更新會連線至 GitHub，下載及測試節點會連線至對應的伺服器。查詢國家或地區時會將節點位址傳給 GeoJS。回報問題前，請移除金鑰、私人連結和 QR 碼。

---

[JINXPIL](https://github.com/JINXPIL) · [歷次版本](https://github.com/JINXPIL/flclash-converter/releases) · [發布指南](./RELEASING.md)
