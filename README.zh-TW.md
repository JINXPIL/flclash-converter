<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md"><b>🇹🇼 繁體中文</b></a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder &amp; INCY Tool</h1>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%80%8F%E8%A6%BD%E5%99%A8%E4%B8%AD%E9%96%8B%E5%95%9F-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="在瀏覽器中開啟"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/%E4%B8%8B%E8%BC%89%E7%89%88%E6%9C%AC-263244?style=for-the-badge&logo=github&logoColor=white" alt="下載版本"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=zh-TW"><img src="https://img.shields.io/badge/%E5%AE%89%E8%A3%9D%E8%A8%AD%E5%AE%9A%E6%AA%94-08795C?style=for-the-badge&logo=github&logoColor=white" alt="安裝設定檔"></a>
</p>

<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=%E7%89%88%E6%9C%AC" alt="版本"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=%E4%B8%8B%E8%BC%89%E6%AC%A1%E6%95%B8" alt="下載次數"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=%E6%98%9F%E8%99%9F" alt="星號"></a>
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-TW">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-TW">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">所有版本</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">回報問題</a>
</p>

<p align="center">
  <a href="#profiles">設定檔</a> · <a href="#start">快速入門</a> · <a href="#editor">編輯檔案</a> · <a href="#download">選擇下載檔案</a><br>
  <a href="#formats">格式</a> · <a href="#clients">用戶端</a> · <a href="#faq">常見問題</a> · <a href="#changes">更新與資料</a> · <a href="#stars">⭐ 星號歷程</a>
</p>

**想直接使用 JINXPIL 的現成設定檔嗎？** 開啟[設定檔頁面](https://jinxpil.github.io/flclash-converter/install.html?lang=zh-TW)。若要處理自己的檔案或調整設定，請選擇下方的編輯器。

| 在瀏覽器中開啟 | 適用情境 |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | 合併連結或檔案、檢查節點清單，匯出 FlClash YAML 或 Xray JSON。 |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | 開啟 INCY 或 HAPP 設定檔，編輯 JSON 並儲存為檔案或連結。 |

### 工具之間有什麼差別？

只需轉換一次格式時，一般轉換器就夠了。若多個檔案內容重複，**Network Builder** 可在匯出前移除重複項目、測試延遲並預覽結果。

文字編輯器可以修改 JSON。**INCY Tool** 還能解析設定檔連結，編輯後重新產生連結。兩個工具負責準備檔案，實際連線由 FlClash、INCY 或 Happ 等用戶端完成。

節點是一筆伺服器資料。訂閱是用戶端取得節點清單的網址。設定檔定義用戶端規則，單靠設定檔無法取得伺服器存取權。

<a name="profiles"></a>

## JINXPIL 預設檔在 INCY 和 Happ 中的用途

**預設檔是一組現成的用戶端規則。** 訂閱提供伺服器清單，預設檔決定應用程式如何處理送往不同位址的請求。換手機或想在 INCY 與 Happ 使用相同規則時，無須逐筆輸入位址。

| 變更項目 | 目前設定檔的例子 |
| --- | --- |
| 區域網路 | 例如，`localhost` 和 `home.arpa` 套用直連規則，方便開啟本機管理介面。 |
| 過濾 | 規則會封鎖部分廣告網域。與網頁內容共用位址的廣告仍可能顯示。 |
| DNS | 預設檔指定將網站名稱解析成 IP 位址的服務，可能與原本的 DNS 設定不同。 |

**可自行決定是否使用預設檔。** 若已有自訂規則或使用公司 DNS，請先儲存目前的設定檔並比較設定。若有問題，可還原備份。預設檔不提供伺服器，也不保證提升速度。

**匯入前檢視規則** · [INCY JSON](./INCY/DEFAULT.json) · [Happ JSON](./HAPP/DEFAULT.json)

### 為什麼要用設定檔頁面？

透過同一個連結就能查看設定檔名稱和日期、選擇應用程式，並從電腦切換到手機。作者在原網址更新設定檔後，重新開啟頁面即可，無須在聊天記錄中找新附件。匯入前請核對日期。

在 INCY 和 Happ 安裝頁面頂端選擇語言。QR Code 和分享連結會保留所選的語言和應用程式。

| 平台 | 操作 |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-TW) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-TW) |
| Throne | [Throne · 設定檔與指南](./Throne/Throne.zh-TW.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| 設定檔編輯器 | [編輯 INCY 或 Happ 設定檔](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**分享** · 分享此頁面的連結

**複製** · 複製設定檔連結以手動匯入

**QR** · 請用手機相機掃描。手機會先開啟此頁面，再開啟應用程式。QR Code 內含網頁網址，請勿使用 INCY 或 Happ 內建的掃描功能。

**Windows** · 若 Windows 無法開啟長連結，綠色按鈕會複製設定檔。請在應用程式中貼上。

若下載失敗，會使用此裝置上最後儲存的副本。

<details>
<summary><b>複製設定檔或檔案網址</b></summary>

**INCY**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-TW
```

**Happ**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-TW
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

[↑ 回到頂端](#top)

<a name="start"></a>

## 🚀 快速入門

### Network Builder

<a href="./media/builder-pc-zh-TW.png"><img src="./media/builder-pc-zh-TW.png" alt="Network Builder · 電腦" width="100%"></a>

將檔案拖曳到輸入欄位，或貼上連結，每行一個。若輸入儲存庫根目錄的連結，請填寫分支及檔案路徑。

| 你想做什麼？ | 連結處理方式 | 結果 |
| --- | --- | --- |
| 篩選並編輯節點 | **下載並擷取節點**<br>► 辨識並加入節點 | 取得可測試、排序及匯出的節點清單 |
| 保留訂閱以便更新 | **將訂閱加入設定檔**<br>► 加入訂閱 | 將來源網址寫入 YAML。請使用內建的 FlClash 範本。 |

按一下輸入欄位下方的按鈕，查看匯入報告，選擇匯出格式，並在下載前檢查結果。

<details>
<summary><b>分支與檔案路徑</b></summary>

若貼上的是儲存庫根目錄連結，請分別填寫分支與檔案路徑。以下範例使用 main 分支中 configs 資料夾內的檔案。

- 分支 → `main`
- 相對於儲存庫根目錄的檔案路徑 → `configs/list.txt`

若有檔案的直接連結，請貼上完整網址。

</details>

### INCY Tool

<a href="./media/incy-pc-zh-TW.png"><img src="./media/incy-pc-zh-TW.png" alt="INCY Tool · 電腦" width="100%"></a>

將連結、Base64 或 JSON 貼到輸入欄並辨識。核對名稱，編輯後儲存。在匯出區選擇 INCY 或 HAPP。給用戶端使用時請複製完整連結。MINI 短連結僅適用於 INCY Tool。下載 JSON 可保留備份。

<a name="editor"></a>

## 編輯檔案

1. 在任一應用程式中選擇 **分頁** → **開啟**，選取 JSON、YAML 或文字檔。若主編輯器已有內容，選擇 **從編輯器匯入** 即可在新分頁編輯副本。
2. 修改後選擇 **檢查**。在手機上點選 **☰** 查看更多指令。
3. **另存新檔** 會下載獨立檔案。選擇 **套用** 並確認後，目前分頁的內容會取代主編輯器中的文字。

`Ctrl+F` 尋找與取代 · `Ctrl+G` 跳至指定行 · `Ctrl+Enter` 檢查

若要比較變更或還原舊版本，請開啟「分頁」旁的版本記錄。

**編輯器設定** · 用 **Aa** 調整字級，用 **⚙** 設定工具列和備份。可在佈景主題選單中選擇 AMOLED 或 Frutiger Aero。

<details>
<summary><b>不含個人資料的範例</b></summary>

開啟分頁，建立 JSON 文件並貼上範例。將 Demo 改成其他名稱，檢查後另存一份。主文件會保持原樣。

```json
{
  "Name": "Demo"
}
```

</details>

### 縮放與手機操作

點選百分比或 **Aa**，選擇**電腦版網站**讓寬頁面符合螢幕。可分別調整介面與字級，或選擇**符合寬度**。

在 Android 上使用「分享」傳送文字或檔案。點選分頁上的 × 關閉，點選分頁列旁的 ↶ 重新開啟最後關閉的分頁。開啟的文件預設未加密儲存在本機。

手機底部的 **Aa** 可調整字級、自動換行和行號。**⛶** 可隱藏工具列。鍵盤顯示時也能用 **☰** 查看指令和文件。

<p align="center">
<a href="./media/builder-phone-zh-TW.png"><img src="./media/builder-phone-zh-TW.png" alt="Network Builder · 手機 · AMOLED" width="38%"></a>
<a href="./media/incy-phone-zh-TW.png"><img src="./media/incy-phone-zh-TW.png" alt="INCY Tool · 手機 · Frutiger Aero" width="38%"></a>
</p>

[↑ 回到頂端](#top)

<a name="download"></a>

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

<details>
<summary><b>安裝與更新</b></summary>

從 17.17 起，桌面版的**更新**會檢查 GitHub Releases。請儲存後再確認。程式會比對 GitHub 提供的 SHA-256 並開啟 MSI、DMG 或 DEB。請在系統中完成安裝。AppImage 會開啟新檔案所在的資料夾。

從 17.18.0 起，Windows 可攜版確認後會在原位替換已驗證的 EXE 並重新啟動。從 17.17.x 升級需手動下載一次 EXE。檔名不變，請在應用程式內查看版本。

</details>

<details>
<summary><b>發行檔案</b></summary>

在 **Assets** 下載所需的 HTML 檔案，再用瀏覽器開啟。ZIP 包含三個頁面、設定檔、六種語言的 README 和 Throne 指南。

- `Network-Builder-X.Y.Z.html` · Network Builder
- `INCY_Tool.html` · INCY Tool
- `install.html` · INCY / Happ
- `Network-Builder-vX.Y.Z.zip` · HTML + JSON + YAML + README

也可單獨下載 JSON 設定檔、DEEPLINK 檔案、Mihomo 設定檔及 Tauri 原始碼壓縮檔。校驗值請見 `SHA256SUMS.txt`。只有本版本提供的安裝程式才會附上。

[發行指南 (RU)](./RELEASING.md)

</details>

<a name="formats"></a>

## 📂 支援的輸入格式

- **檔案連結** · GitHub, GitLab, Codeberg, Gitea, SourceHut, Bitbucket
- **其他來源** · GitHub Gist, Pastebin, Rentry, Dropbox
- **檔案與文字** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

| 通訊協定 | 連結前綴 |
| --- | --- |
| VLESS / VMess | `vless://` · `vmess://` |
| Trojan | `trojan://` |
| Hysteria2 | `hysteria2://` · `hy2://` |
| Shadowsocks / ShadowsocksR | `ss://` · `ssr://` |

<a name="clients"></a>

<details>
<summary><b>用戶端</b></summary>

**💻 桌面端 (Win/Mac/Linux)** · [Throne](https://github.com/throneproj/Throne) · [Happ](https://www.happ.su/main) · [v2RayTun](https://v2raytun.com/) · [v2rayN](https://github.com/2dust/v2rayN) · [FlClash](https://github.com/chen08209/FlClash) · [Karing](https://github.com/KaringX/karing) · [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)

**🤖 Android 安卓端** · [v2RayTun](https://v2raytun.com/) · [FlClash](https://github.com/chen08209/FlClash) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Exclave](https://github.com/ExclaveNetwork/Exclave) · [Sing-box](https://github.com/SagerNet/sing-box) · [Hiddify App](https://github.com/hiddify/hiddify-app) · [v2rayNG](https://github.com/2dust/v2rayNG) · [Karing](https://github.com/KaringX/karing) · [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)

**🍏 iOS 端** · [v2RayTun](https://v2raytun.com/) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Karing](https://apps.apple.com/us/app/karing/id6472431552) · [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968) · [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) · [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475) · [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)

</details>

[↑ 回到頂端](#top)

<a name="faq"></a>

## 💡 常見問題

<details>
<summary><b>為何無法載入連結？</b></summary>

每個遠端檔案上限為 12 MB，下載逾時時間為 15 秒。若瀏覽器因 CORS 限制而封鎖要求，請手動下載檔案並在應用程式中開啟。

</details>

<details>
<summary><b>為什麼匯入的節點比檔案中的少？</b></summary>

通訊協定、伺服器和連接埠都相同的節點會視為重複項目。預覽只顯示前 300 張卡片，不會因此截斷清單。

</details>

<details>
<summary><b>節點測試沒有回應怎麼辦？</b></summary>

部分伺服器不會回應瀏覽器的要求。刪除前請在用戶端測試該節點。

</details>

<a name="changes"></a>

## 更新與資料

**更新前**，請將重要文件匯出為檔案。直接覆蓋安裝。移除應用程式或清除網站資料可能會刪除本機草稿和歷程記錄。

**顯示套件尚未發布？** 各平台建置完成後會陸續上傳檔案。請在[發布頁面](https://github.com/JINXPIL/flclash-converter/releases/latest)核對系統、架構和副檔名。若找不到所需檔案，請查看[建置狀態](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml)，稍後再試。

**隱私。** 瀏覽器在本機解析文字。檢查更新會連線至 GitHub，下載及測試節點會連線至對應的伺服器。查詢國家或地區時會將節點位址傳給 GeoJS。回報問題前，請移除金鑰、私人連結和 QR 碼。

[JINXPIL](https://github.com/JINXPIL) · [歷次版本](https://github.com/JINXPIL/flclash-converter/releases) · [發布指南](./RELEASING.md)

<a name="stars"></a>

## ⭐ 星號歷程

[![星號歷程](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ 回到頂端](#top)
