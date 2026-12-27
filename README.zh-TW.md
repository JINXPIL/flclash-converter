<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md"><b>🇹🇼 繁體中文</b></a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder v17.19.5 ULTRA</h1>

<p align="center">
  Network Builder 可將連結、檔案和訂閱轉換為適用於 FlClash 等用戶端的設定檔。你可以直接在瀏覽器中檢查及編輯結果。
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%80%8F%E8%A6%BD%E5%99%A8%E4%B8%AD%E9%96%8B%E5%95%9F-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="在瀏覽器中開啟"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/%E4%B8%8B%E8%BC%89%E7%89%88%E6%9C%AC-263244?style=for-the-badge&logo=github&logoColor=white" alt="下載版本"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=zh-TW"><img src="https://img.shields.io/badge/%E5%AE%89%E8%A3%9D%E8%A8%AD%E5%AE%9A%E6%AA%94-08795C?style=for-the-badge&logo=github&logoColor=white" alt="安裝設定檔"></a>
</p>

### 安裝應用程式

[Network Builder ↗](https://jinxpil.github.io/flclash-converter/) · [INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) · **[下載應用程式](https://github.com/JINXPIL/flclash-converter/releases/latest)**

| Web / PWA | Android | Windows x64 · ARM64 · x86 | Linux x64 · ARM64 | macOS Intel · Apple Silicon |
|---|---|---|---|---|
| Network Builder | APK | EXE · MSI | DEB · AppImage (x64) | DMG |
| INCY Tool | APK | EXE · MSI | DEB · AppImage (x64) | DMG |

**Docker · AMD64 / ARM64**

在專案資料夾中執行 `docker compose up -d --build --wait`，然後開啟 [localhost:8080](http://localhost:8080/)。

開啟網頁版，在瀏覽器選單中選擇「安裝應用程式」或「加入主畫面」。首次開啟時需要網路連線。


<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=%E7%89%88%E6%9C%AC" alt="版本"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=%E4%B8%8B%E8%BC%89%E6%AC%A1%E6%95%B8" alt="下載次數"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=%E6%98%9F%E8%99%9F" alt="星號"></a><br>
  <a href="https://jinxpil.github.io/flclash-converter/">Network Builder</a> · <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html">INCY Config Tool</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-TW">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-TW">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">所有版本</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">回報問題</a>
</p>

<p align="center">
  <a href="#start"><b>快速入門</b></a> · <a href="#profiles"><b>設定檔</b></a> · <a href="#formats"><b>格式</b></a> · <a href="#clients"><b>用戶端</b></a> · <a href="#faq"><b>常見問題</b></a> · <a href="#changes"><b>更新內容</b></a> · <a href="#tools"><b>工具與參考資料</b></a>
</p>
**分頁** 可編輯 JSON、YAML 與文字。**套用** 確認後將目前文件傳回主編輯器。**☰** 顯示全部命令，**⚙** 設定備份、工具列、系統主題與節能模式。Ctrl+F 搜尋取代，Ctrl+G 跳至指定行，Ctrl+Enter 檢查語法。分頁預設在本機以明文儲存，請單獨匯出重要檔案。Android 支援分享文字與檔案。


### 📱 Android 8 以上版本

切換到**電腦版**後，從左側選擇面板。寬螢幕上，面板與編輯器會並排顯示。點選**程式碼**可收合面板。Builder 的**自動換行**只會改變顯示方式。編輯器也可單獨全螢幕顯示。儲存變更後，點選 **更新** 並在 Android 確認安裝。若版本低於 17.15，請先手動覆蓋安裝新版 APK。

點選百分比或 **Aa**，選擇**電腦版網站**讓寬頁面符合螢幕。可分別調整介面與字級，或選擇**符合寬度**。

從 17.17 起，桌面版的**更新**會檢查 GitHub Releases。請儲存後再確認。程式會比對 GitHub 提供的 SHA-256 並開啟 MSI、DMG 或 DEB。請在系統中完成安裝。AppImage 會開啟新檔案所在的資料夾。

從 17.18.0 起，Windows 可攜版確認後會在原位替換已驗證的 EXE 並重新啟動。從 17.17.x 升級需手動下載一次 EXE。檔名不變，請在應用程式內查看版本。

從 17.17.1 起，Android 和桌面應用程式會在本機儲存輸入內容和草稿，並在更新前確認儲存成功。請直接覆蓋安裝，勿解除安裝或清除資料。使用 17.17 時，請先匯出重要文件。

**[下載 Android 版](https://github.com/JINXPIL/flclash-converter/releases/latest)** · `Network-Builder-17.19.5.apk`

17.11 版會與 17.05 版並存。切換前請在舊應用程式中備份資料。資料不會自動移轉。

若發行版本未附 APK，請使用網頁版。

<a name="start"></a>

## 🚀 快速入門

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

<details>
<summary><b>介面截圖</b></summary>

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

## 📲 設定檔與指南

在 INCY 和 Happ 安裝頁面頂端選擇語言。QR Code 和分享連結會保留所選的語言和應用程式。

| 平台 | 操作 |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-TW) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-TW) |
| Throne | [Throne · 設定檔與指南](./Throne/Throne.zh-TW.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| 設定檔編輯器 | [編輯 INCY 或 Happ 設定檔](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**手機** — 請選擇應用程式。若未開啟，請按安裝頁面上的按鈕。

在 Windows 上，請複製設定檔並貼到所選的應用程式中。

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

<details>
<summary><b>安裝詳細說明</b></summary>

<p align="center">
  <img src="media/install-page.png" alt="設定檔安裝頁面" width="280">
</p>

* 🔀 **INCY / Happ 切換：** 自動記住您的選擇。也可以直接在連結中指定應用程式 —— `install.html?app=incy` 或 `install.html?app=happ`。
* 📱 **手機掃碼：** 在電腦上 QR Code 直接顯示 —— 用手機相機掃描即可開啟頁面，隨後自動啟動應用程式。點擊 QR Code 可全螢幕顯示。*（設定連結本身有數十 KB，無法放入 QR Code，因此 QR Code 中存放的是頁面網址。）*
* 🚀 **手機端自動啟動：** 若連結中已指定應用程式，頁面在載入設定檔後會自動開啟它。未能開啟時，會顯示附有用戶端下載連結的提示。
* 🌐 **雙資料來源：** 同時從 GitHub 與 jsDelivr 鏡像並行載入設定檔，優先使用最新的 GitHub 版本。
* 💾 **無需 GitHub 也能用：** 最近一次下載的版本會快取在裝置上，GitHub 無法連線時自動使用。
* 🏷️ **安裝內容一目了然：** 直接從設定連結中讀取設定檔名稱與更新日期。
* 💻 **Windows 電腦透過剪貼簿匯入：** 完整的設定連結超出 Windows 能傳給應用程式的長度上限，因此按鈕會複製設定檔，頁面會提示在應用程式中貼上的位置。手機端依然一鍵完成。也可透過「複製」按鈕和文字框取得完整連結手動匯入。
* 🔒 **零依賴：** 單一 HTML 檔案，無外部函式庫（內建 QR Code 產生器），並啟用嚴格的 CSP —— 頁面只下載設定檔，不會向任何地方傳送資料。

</details>

<details>
<summary><b>🔮 INCY Config Tool (終極 PWA 環境)</b></summary>

除了全域設定轉換器，本專案還提供**專為行動裝置設計的獨立離線開發環境 (IDE)**，用於隨時隨地精準修改 `incy://` 和 `happ://` 路由設定檔。

* 📱 **零依賴與漸進式應用 (PWA)：** 單檔案架構，無外部第三方相依性。支援 100% 離線運作，可新增至手機主畫面作為原生應用使用。
* 🪄 **INCY-MINI 緊湊包裝：** 獨家網址壓縮演算法（壓縮率達 5 倍以上），可突破即時通訊軟體的長訊息限制並支援自動解壓縮。
* 🚀 **深層連結直接啟動：** 一鍵直接將修改後的規則套用至客戶端。
* 🧠 **行動智慧編輯器：** 智慧自動縮排、即時 JSON 語法錯誤定位並自動捲動、復原重做支援、格式管理與歷史修改快照。

👉 **[立即開啟 INCY Config Tool](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)**

</details>

<details>
<summary><b>🎯 官方精選預設</b></summary>

<table width="100%">
<thead><tr><th align="left">平台</th><th align="left">設定類型</th><th align="left">匯入連結</th></tr></thead>
<tbody>
<tr>
  <td>👑 <b>Throne</b><br><i>(桌面客戶端)</i></td>
  <td>智慧分流（本地服務與銀行直連，受限資源走代理），內建去廣告規則。</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/Throne/Throne_INSTALL.DEEPLINK">Throne · Deep Link</a><br>
    <a href="./Throne/Throne.zh-TW.md">📄 檢視說明文件</a>
  </td>
</tr>
<tr>
  <td>📱 <b>Happ (分流路由)</b></td>
  <td>最佳化路由規則，整合去廣告。</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=zh-TW">⚡ 一鍵快速安裝</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/HAPP/DEFAULT.json">📄 檢視 JSON 原始碼</a>
  </td>
</tr>
<tr>
  <td>📱 <b>INCY (分流路由)</b></td>
  <td>最佳化路由規則，整合去廣告。</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=zh-TW">⚡ 一鍵快速安裝</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/INCY/DEFAULT.json">📄 檢視 JSON 原始碼</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(VPS 路由規則)</i></td>
  <td>乾淨的直連、代理、阻擋規則區塊，適用於 VPS 伺服器端部署。</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/refs/heads/main/MIHOMO/routing.yaml">⚡ 複製 RAW (routing.yaml)</a><br>
    <a href="https://github.com/JINXPIL/flclash-converter/blob/main/MIHOMO/routing.yaml">📄 檢視檔案</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(完整設定)</i></td>
  <td>v79.0 Ultimate（深度防 DPI 偵測，嚴格 TLS 規範）。</td>
  <td><a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/ULTIMATE.yml">🔗 匯入 YML 完整設定</a></td>
</tr>
</tbody>
</table>

</details>

[↑ 回到頂端](#top)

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

<details>
<summary><b>FlClash 該選哪個檔案？</b></summary>

手機或電腦請選擇啟用 TUN 的 YAML，路由器請選擇停用 TUN 的 YAML。匯入前請檢查檔案內容。

</details>

<details>
<summary><b>內建訂閱去哪了？</b></summary>

從 17.09 版起，請手動加入需要的來源。升級前請儲存訂閱網址。

</details>

<details>
<summary><b>資料與網路要求</b></summary>

資料在瀏覽器中解析。頁面會載入外部相依套件，並透過 GitHub 檢查版本。下載與節點測試會連線至對應的伺服器。偵測國家或地區時會將節點位址傳送至 GeoJS。請勿公開私人連結、QR Code 和記錄。

</details>

[↑ 回到頂端](#top)

<a name="changes"></a>

## ✨ v17.11 更新內容

- APK 內建離線 YAML 解析和 QR Code 產生功能。下載訂閱需要連網並使用 HTTPS。請使用 Android 系統檔案選擇器開啟和儲存檔案。
- 可以透過 GitHub Actions 建立 INCY Tool 桌面預覽版。這是獨立的應用程式。

[所有版本](https://github.com/JINXPIL/flclash-converter/releases)

### 📦 發行檔案

在 **Assets** 下載所需的 HTML 檔案，再用瀏覽器開啟。ZIP 包含三個頁面、設定檔、六種語言的 README 和 Throne 指南。

- `Network-Builder-17.19.5.html` · Network Builder
- `INCY_Tool.html` · INCY Config Tool
- `install.html` · INCY / Happ
- `Network-Builder-v17.19.5.zip` · HTML + JSON + YAML + README

也可單獨下載 JSON 設定檔、DEEPLINK 檔案、Mihomo 設定檔及 Tauri 原始碼壓縮檔。校驗值請見 `SHA256SUMS.txt`。只有本版本提供的安裝程式才會附上。

[發行指南 (RU)](./RELEASING.md)

<a name="clients"></a>

## 📱 用戶端

<details>
<summary><b>💻 桌面端 (Win/Mac/Linux)</b></summary>

* [Throne](https://github.com/throneproj/Throne) — 👑 NekoRay 的現代化跨平台繼承者。 **(推薦)**
* [Happ](https://www.happ.su/main) — 跨平台桌面客戶端。
* [v2RayTun](https://v2raytun.com/) — 基於 Xray 核心的高速客戶端。
* [v2rayN](https://github.com/2dust/v2rayN) — Windows 端老牌客戶端。
* [FlClash](https://github.com/chen08209/FlClash) — 輕量跨平台客戶端。
* [Karing](https://github.com/KaringX/karing)
* [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)
* ~~[NekoRay](https://github.com/MatsuriDayo/nekoray)~~ *(已棄用)*
</details>

<details>
<summary><b>🤖 Android 安卓端</b></summary>

* [v2RayTun](https://v2raytun.com/) — 基於 Xray 核心的高速客戶端。
* [FlClash](https://github.com/chen08209/FlClash) — 跨平台客戶端。
* [Incy](https://incy.cc/) — 極速匯入的行動客戶端。
* [Happ](https://www.happ.su/main) — 代理管理工具。
* [Exclave](https://github.com/ExclaveNetwork/Exclave) — 維護活躍的 NekoBox 現代分支。
* [Sing-box](https://github.com/SagerNet/sing-box) — 官方純淨核心。
* [Hiddify App](https://github.com/hiddify/hiddify-app) — 通用多協定客戶端。
* [v2rayNG](https://github.com/2dust/v2rayNG) — 穩定老牌工具。
* [Karing](https://github.com/KaringX/karing)
* [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)
* ~~[NekoBox For Android](https://github.com/MatsuriDayo/NekoBoxForAndroid)~~ *(已棄用)*
</details>

<details>
<summary><b>🍏 iOS 端</b></summary>

* [v2RayTun](https://v2raytun.com/) — iOS 高速安全客戶端。
* [Incy](https://incy.cc/) — App Store 上架客戶端。
* [Happ](https://www.happ.su/main) — 便捷代理工具。
* [Karing](https://apps.apple.com/us/app/karing/id6472431552)
* [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968)
* [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)
* [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475)
* [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)
</details>

[↑ 回到頂端](#top)

<a name="tools"></a>

## 🧰 工具與參考資料

<p align="center">
  🛠️ <b>作者專案生態系：</b><br>
  🚀 <a href="https://github.com/JINXPIL/xui-bootstrap"><b>xui-bootstrap</b></a> — <i>1分鐘在乾淨VPS上一鍵自動化部署 3x-ui + VLESS Reality + BBR + 防洩漏</i><br>
  🤖 <a href="https://github.com/JINXPIL/json-yaml-ai"><b>JSON-YAML-AI</b></a> — <i>智慧代理網路設定分析器與驗證工具</i>
</p>

<details>
<summary><b>🚦 分流策略邏輯</b></summary>

<table width="100%">
<tbody>
<tr>
  <td>🔴 <b>BLOCK (阻擋)</b></td>
  <td>廣告聯盟、資料分析追蹤、遙測服務（節省伺服器流量與裝置功耗）。</td>
</tr>
<tr>
  <td>🟢 <b>DIRECT (直連)</b></td>
  <td>在地電信業者、本土政務系統、在地銀行應用（極低延遲，避免風控）。</td>
</tr>
<tr>
  <td>🔵 <b>PROXY (代理)</b></td>
  <td>YouTube, Instagram, ChatGPT, 國際 CDN 及所有境外受限流量。</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🛡️ DNS 架構</b></summary>

<table width="100%">
<thead><tr><th align="center">流向</th><th align="left">上游 DNS</th><th align="left">設計目的</th></tr></thead>
<tbody>
<tr>
  <td align="center">🏠 <b>DIRECT (本地)</b></td>
  <td><a href="https://dns.yandex.ru/">Yandex DNS</a> <code>77.88.8.8</code></td>
  <td>本地資源毫秒級解析，極低延遲，無需開啟 VPN 即可生效。</td>
</tr>
<tr>
  <td align="center">🌍 <b>PROXY (國際)</b></td>
  <td><a href="https://developers.cloudflare.com/1.1.1.1/">Cloudflare</a> / <a href="https://developers.google.com/speed/public-dns/">Google</a></td>
  <td>遠端安全解析代理流量，徹底防範本端網路業者 DNS 污染與劫持。</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🤝 社群開源分流規則集推薦</b></summary>

* [Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing) — 由 *hydraponique* 維護的高品質分流規則儲存庫，持續適配 **INCY, HAPP** 及 **Clash Meta**。

</details>

<details>
<summary><b>🖥️ 伺服器基礎架構：xui-bootstrap</b></summary>

需要為我們的設定與客戶端自建專屬伺服器？一鍵自動化部署節點：

* 🚀 **[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)** — 適用於乾淨 VPS（Ubuntu 22.04 / 24.04、Debian 11 / 12）的 **3x-ui** 面板 60 秒一鍵自動化部署腳本。
  * **Reality 與 Self-steal 偽裝：** 自動偵測目標偽裝網域的 TLS 1.3 + H2 支援並比對 ASN。
  * **高速網路最佳化：** 深度最佳化 `sysctl`，啟用 **BBR + fq** 壅塞控制演算法及 MTU 探測。
  * **安全防護：** 隔離 Web 面板連接埠（預設僅限 SSH 通道存取），整合 UFW 防火牆與 Fail2ban 防暴力破解。
  * **防洩漏路由：** 於 Xray 核心層級阻斷俄羅斯網域及網段（`geoip:ru`），徹底杜絕回源洩漏風險。

</details>

<details>
<summary><b>🛡️ 深度封包檢測 (DPI) 繞過工具</b></summary>

* [Zapret](https://github.com/bol-van/zapret) — 系統級強大的 DPI 深度對抗工具。
* [Zapret2](https://github.com/bol-van/zapret2) — 由 `bol-van` 研發的全新實驗分支。
* [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) — 針對主流特定服務的預設繞過腳本。
* [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) — Windows 端經典本地工具。
* [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) — 基於 WebSocket 的 Telegram 專用代理穿透工具。

</details>

<details>
<summary><b>🌐 極嚴白名單穿透工具 (TURN 與 WebRTC 隧道)</b></summary>

* [csqtt](https://github.com/amurcanov/csqtt) — 將任意網路流量偽裝成正常語音視訊會議媒體流（TURN/RTP）的高效能隧道工具。
* [olcrtc](https://github.com/openlibrecommunity/olcrtc) — 基於 TCP-over-WebRTC 的加密隧道，模擬加入大型會議服務。
* [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) — 透過受信任白名單視訊會議的 TURN 中繼節點轉發 WireGuard / Hysteria 流量。
* [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android) — 原生 Android 客戶端 (WDTT)，透過白名單媒體中繼轉發 WireGuard。

</details>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-544500?style=flat-square" alt="JavaScript"> <img src="https://img.shields.io/badge/JSON-263244?style=flat-square" alt="JSON"> <img src="https://img.shields.io/badge/YAML-CB171E?style=flat-square" alt="YAML">
</p>

### ⭐ 贊助與支援

**如果 Network Builder ULTRA、INCY Tool 或分流規則對您有所幫助，請在 GitHub 為本專案點亮一顆星！** :star2:

[![Star History Chart](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ 回到頂端](#top)
