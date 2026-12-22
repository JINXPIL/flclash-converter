<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md"><b>🇹🇼 繁體中文</b></a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

# Network Builder v17.09 ULTRA

Network Builder 可將連結、檔案和訂閱轉換為適用於 FlClash 等用戶端的設定檔。你可以直接在瀏覽器中檢查及編輯結果。

**[在瀏覽器中開啟](https://jinxpil.github.io/flclash-converter/)** · **[下載發行版本](https://github.com/JINXPIL/flclash-converter/releases/latest)**

## 快速入門

1. 將檔案拖曳到輸入欄位，或貼上連結，每行一個。若輸入儲存庫根目錄的連結，請填寫分支及檔案路徑。
2. 若要取得個別節點，請選擇「下載並擷取節點」。若要在 YAML 中保留訂閱網址，請選擇「將訂閱加入設定檔」並使用內建的 FlClash 範本。
3. 按一下輸入欄位下方的按鈕，查看匯入報告，選擇匯出格式，並在下載前檢查結果。

## v17.09 更新內容

- 可同時處理最多四個來源。單一來源失敗時，其他來源仍會繼續處理。按下「停止」即可取消進行中的下載。
- 內建範本不再預設第三方訂閱。升級前請檢查來源，並手動加入要保留的訂閱。
- 已更新六種介面語言的提示和通知。波斯語介面採用由右至左的版面配置。

## 支援的輸入格式

- **檔案連結** · GitHub, GitLab, Codeberg, Gitea, SourceHut, Bitbucket
- **其他來源** · GitHub Gist, Pastebin, Rentry, Dropbox
- **節點連結** · VLESS, VMess, Trojan, Hysteria2 (hy2), Shadowsocks, ShadowsocksR
- **檔案與文字** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

每個遠端檔案上限為 12 MB，下載逾時時間為 15 秒。若瀏覽器因 CORS 限制而封鎖要求，請手動下載檔案並在應用程式中開啟。

> [!IMPORTANT]
> 資料在瀏覽器中解析。頁面會載入外部相依套件，並透過 GitHub 檢查版本。下載與節點測試會連線至對應的伺服器。偵測國家或地區時會將節點位址傳送至 GeoJS。請勿公開私人連結、QR Code 和記錄。

---

<p align="center">
  🛠️ <b>作者專案生態系：</b><br>
  🚀 <a href="https://github.com/JINXPIL/xui-bootstrap"><b>xui-bootstrap</b></a> — <i>1分鐘在乾淨VPS上一鍵自動化部署 3x-ui + VLESS Reality + BBR + 防洩漏</i><br>
  🤖 <a href="https://github.com/JINXPIL/json-yaml-ai"><b>JSON-YAML-AI</b></a> — <i>智慧代理網路設定分析器與驗證工具</i>
</p>

---

### ⚡ 新特色：一鍵安裝設定檔 (INCY / Happ)

一個頁面同時支援 **INCY** 與 **Happ**，取代原先的 `incy.html` 和 `happ.html`：選擇應用程式，輕點一下即可新增分流設定檔。*（頁面介面為俄語。）*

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

| 應用程式 | 安裝連結 |
| :--- | :--- |
| 📱 **INCY** | [jinxpil.github.io/flclash-converter/install.html?app=incy](https://jinxpil.github.io/flclash-converter/install.html?app=incy) |
| 📱 **Happ** | [jinxpil.github.io/flclash-converter/install.html?app=happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ) |

👉 **[開啟安裝頁面](https://jinxpil.github.io/flclash-converter/install.html)**

---

### 🔮 INCY Config Tool (終極 PWA 環境)

除了全域設定轉換器，本專案還提供**專為行動裝置設計的獨立離線開發環境 (IDE)**，用於隨時隨地精準修改 `incy://` 和 `happ://` 路由設定檔。

* 📱 **零依賴與漸進式應用 (PWA)：** 單檔案架構，無外部第三方相依性。支援 100% 離線運作，可新增至手機主畫面作為原生應用使用。
* 🪄 **INCY-MINI 緊湊包裝：** 獨家網址壓縮演算法（壓縮率達 5 倍以上），可突破即時通訊軟體的長訊息限制並支援自動解壓縮。
* 🚀 **深層連結直接啟動：** 一鍵直接將修改後的規則套用至客戶端。
* 🧠 **行動智慧編輯器：** 智慧自動縮排、即時 JSON 語法錯誤定位並自動捲動、復原重做支援、格式管理與歷史修改快照。

👉 **[立即開啟 INCY Config Tool](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)**

---

### 📸 介面預覽 (ULTRA Design)

<p align="center">
  <a href="https://raw.githubusercontent.com/jinxpil/flclash-converter/main/media/Gemini_Generated_Image_w0ysv7w0ysv7w0ys.png" target="_blank">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/jinxpil/flclash-converter/main/media/Gemini_Generated_Image_w0ysv7w0ysv7w0ys.png">
      <img alt="JSON to YAML" src="https://raw.githubusercontent.com/jinxpil/flclash-converter/main/media/Gemini_Generated_Image_w0ysv7w0ysv7w0ys.png" width="48%">
    </picture>
  </a>
  
  <a href="https://raw.githubusercontent.com/jinxpil/flclash-converter/main/media/firefox_DHEZPiG4oz.png" target="_blank">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/jinxpil/flclash-converter/main/media/firefox_DHEZPiG4oz.png">
      <img alt="Converter" src="https://raw.githubusercontent.com/jinxpil/flclash-converter/main/media/firefox_DHEZPiG4oz.png" width="48%">
    </picture>
  </a>
</p>

---

### 🎯 官方精選預設

<table width="100%">
<thead><tr><th align="left">平台</th><th align="left">設定類型</th><th align="left">匯入連結</th></tr></thead>
<tbody>
<tr>
  <td>👑 <b>Throne</b><br><i>(桌面客戶端)</i></td>
  <td>智慧分流（本地服務與銀行直連，受限資源走代理），內建去廣告規則。</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/Throne/Throne_INSTALL.DEEPLINK">⚡ 複製 Deeplink</a><br>
    <a href="https://github.com/JINXPIL/flclash-converter/blob/main/Throne/Throne.md">📄 檢視說明文件</a>
  </td>
</tr>
<tr>
  <td>📱 <b>Happ (分流路由)</b></td>
  <td>最佳化路由規則，整合去廣告。</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ">⚡ 一鍵快速安裝</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/HAPP/DEFAULT.json">📄 檢視 JSON 原始碼</a>
  </td>
</tr>
<tr>
  <td>📱 <b>INCY (分流路由)</b></td>
  <td>最佳化路由規則，整合去廣告。</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy">⚡ 一鍵快速安裝</a><br>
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

---

### 🖥️ 伺服器基礎架構：xui-bootstrap

需要為我們的設定與客戶端自建專屬伺服器？一鍵自動化部署節點：

* 🚀 **[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)** — 適用於乾淨 VPS（Ubuntu 22.04 / 24.04、Debian 11 / 12）的 **3x-ui** 面板 60 秒一鍵自動化部署腳本。
  * **Reality 與 Self-steal 偽裝：** 自動偵測目標偽裝網域的 TLS 1.3 + H2 支援並比對 ASN。
  * **高速網路最佳化：** 深度最佳化 `sysctl`，啟用 **BBR + fq** 壅塞控制演算法及 MTU 探測。
  * **安全防護：** 隔離 Web 面板連接埠（預設僅限 SSH 通道存取），整合 UFW 防火牆與 Fail2ban 防暴力破解。
  * **防洩漏路由：** 於 Xray 核心層級阻斷俄羅斯網域及網段（`geoip:ru`），徹底杜絕回源洩漏風險。

---

### 🤝 社群開源分流規則集推薦

* [Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing) — 由 *hydraponique* 維護的高品質分流規則儲存庫，持續適配 **INCY, HAPP** 及 **Clash Meta**。

---

### 🚦 分流策略邏輯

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

---

### 🛡️ DNS 架構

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

---
> [!NOTE]
> **NekoBox** 與 **NekoRay** 已停止積極維護。推薦遷移至基於現代 **sing-box** 及 **Xray** 核心的最新客戶端（例如 **Throne**）。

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

---

### 🛡️ 深度封包檢測 (DPI) 繞過工具

* [Zapret](https://github.com/bol-van/zapret) — 系統級強大的 DPI 深度對抗工具。
* [Zapret2](https://github.com/bol-van/zapret2) — 由 `bol-van` 研發的全新實驗分支。
* [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) — 針對主流特定服務的預設繞過腳本。
* [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) — Windows 端經典本地工具。
* [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) — 基於 WebSocket 的 Telegram 專用代理穿透工具。

---

### 🌐 極嚴白名單穿透工具 (TURN 與 WebRTC 隧道)

* [csqtt](https://github.com/amurcanov/csqtt) — 將任意網路流量偽裝成正常語音視訊會議媒體流（TURN/RTP）的高效能隧道工具。
* [olcrtc](https://github.com/openlibrecommunity/olcrtc) — 基於 TCP-over-WebRTC 的加密隧道，模擬加入大型會議服務。
* [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) — 透過受信任白名單視訊會議的 TURN 中繼節點轉發 WireGuard / Hysteria 流量。
* [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android) — 原生 Android 客戶端 (WDTT)，透過白名單媒體中繼轉發 WireGuard。

---

### ⭐ 贊助與支援

**如果 Network Builder ULTRA、INCY Tool 或分流規則對您有所幫助，請在 GitHub 為本專案點亮一顆星！** :star2:

[![Star History Chart](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)
