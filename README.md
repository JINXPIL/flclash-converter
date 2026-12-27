<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md"><b>🇷🇺 Русский</b></a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder v17.19.5 ULTRA</h1>

<p align="center">
  Network Builder собирает конфигурации для FlClash и других клиентов из ссылок, файлов и подписок. Результат можно редактировать прямо в браузере.
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/%D0%9E%D1%82%D0%BA%D1%80%D1%8B%D1%82%D1%8C%20%D0%B2%20%D0%B1%D1%80%D0%B0%D1%83%D0%B7%D0%B5%D1%80%D0%B5-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Открыть в браузере"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/%D0%A1%D0%BA%D0%B0%D1%87%D0%B0%D1%82%D1%8C%20%D1%80%D0%B5%D0%BB%D0%B8%D0%B7-263244?style=for-the-badge&logo=github&logoColor=white" alt="Скачать релиз"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=ru"><img src="https://img.shields.io/badge/%D0%A3%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%D1%84%D0%B8%D0%BB%D1%8C-08795C?style=for-the-badge&logo=github&logoColor=white" alt="Установить профиль"></a>
</p>

### Приложения и установка

[Network Builder ↗](https://jinxpil.github.io/flclash-converter/) · [INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) · **[Скачать сборки](https://github.com/JINXPIL/flclash-converter/releases/latest)**

| Web / PWA | Android | Windows x64 · ARM64 · x86 | Linux x64 · ARM64 | macOS Intel · Apple Silicon |
|---|---|---|---|---|
| Network Builder | APK | EXE · MSI | DEB · AppImage (x64) | DMG |
| INCY Tool | APK | EXE · MSI | DEB · AppImage (x64) | DMG |

**Docker · AMD64 / ARM64**

В папке проекта выполните `docker compose up -d --build --wait`, затем откройте [localhost:8080](http://localhost:8080/). [Инструкция](docker/README.md)

На телефоне или компьютере откройте нужную веб-версию и выберите в меню браузера «Установить приложение» или «На экран Домой». Для первого запуска нужен интернет.


<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=%D0%92%D0%B5%D1%80%D1%81%D0%B8%D1%8F" alt="Версия"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=%D0%97%D0%B0%D0%B3%D1%80%D1%83%D0%B7%D0%BA%D0%B8" alt="Загрузки"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=%D0%97%D0%B2%D1%91%D0%B7%D0%B4%D1%8B" alt="Звёзды"></a><br>
  <a href="https://jinxpil.github.io/flclash-converter/">Network Builder</a> · <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html">INCY Config Tool</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=ru">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=ru">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">Все релизы</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">Сообщить об ошибке</a>
</p>

<p align="center">
  <a href="#start"><b>Быстрый старт</b></a> · <a href="#profiles"><b>Профили</b></a> · <a href="#formats"><b>Форматы</b></a> · <a href="#clients"><b>Клиенты</b></a> · <a href="#faq"><b>Вопросы</b></a> · <a href="#changes"><b>Что нового</b></a> · <a href="#tools"><b>Инструменты и справка</b></a>
</p>
**На телефоне** во вкладках нажмите **Aa** внизу для настройки шрифта (9–24 пикселя), переноса и нумерации. **⛶** скрывает панели, а **☰** позволяет переключать документы и вызывать команды даже при открытой клавиатуре. В основном редакторе Builder длинная конфигурация прокручивается внутри поля.

**Вкладки** рядом с «Версиями» открывают отдельный редактор JSON, YAML и текста. **Из редактора** копирует текущую конфигурацию, **Применить** переносит активный документ обратно после подтверждения. **☰** открывает все команды. В **⚙** можно настроить панель, копии, тему устройства и экономию ресурсов. Ctrl+F открывает поиск с заменой, Ctrl+G переходит к строке, Ctrl+Enter проверяет синтаксис. Нажмите на версию рядом с JINXPIL для просмотра изменений. Открытые вкладки по умолчанию сохраняются локально без шифрования. Для важных документов скачивайте отдельные копии. На Android можно отправить текст или файлы через «Поделиться».


### 📱 Android 8 и новее

В **режиме ПК** откройте нужную панель слева. На широком экране она появится рядом с редактором. Нажмите **Код**, чтобы скрыть панель. В Builder кнопка **Перенос** меняет только отображение длинных строк. Кнопка **На весь экран** разворачивает редактор. Для обновления сохраните изменения, нажмите **Обновить** и подтвердите установку в Android. В версиях до 17.15 сначала установите новый APK вручную поверх старого.

Нажмите кнопку с процентами или **Aa** в редакторе. Галочка **Версия для ПК** включает широкую страницу с подгонкой под экран. Ползунки отдельно меняют масштаб и шрифт. **По ширине** возвращает автоматический масштаб.

В настольных сборках с 17.17 кнопка **Обновить** проверяет GitHub Releases. Сохраните работу перед подтверждением. Приложение сверяет SHA-256 с данными GitHub и открывает MSI, DMG или DEB. Завершите установку в системе. Для AppImage откроется папка с новым файлом.

Переносимая версия Windows с 17.18.0 после подтверждения заменяет проверенный EXE по прежнему пути и перезапускается. Для перехода с 17.17.x скачайте новый EXE один раз вручную. Имя файла сохраняется, поэтому версию смотрите в окне приложения.

С версии 17.17.1 приложения Android и ПК сохраняют рабочие данные локально, в том числе исходный текст и черновик. Перед обновлением сохранение проверяется. Устанавливайте поверх прежней версии без удаления приложения и очистки его данных. Если у вас версия 17.17, сначала сохраните важные документы в файлы.

**[Скачать для Android](https://github.com/JINXPIL/flclash-converter/releases/latest)** · `Network-Builder-17.19.5.apk`

Версия 17.11 устанавливается отдельно от APK 17.05. Сохраните данные в старом приложении перед переходом. Новое приложение не переносит их автоматически.

Если APK отсутствует в релизе, откройте веб-версию.

<a name="start"></a>

## 🚀 Быстрый старт

Перетащите файл в окно или вставьте ссылки по одной на строку. Для ссылки на корень репозитория укажите ветку и путь к файлу.

| Что вы хотите сделать? | Режим обработки ссылок | Что получится |
| --- | --- | --- |
| Отобрать и отредактировать узлы | **Скачать и извлечь узлы**<br>► Распознать и добавить узлы | Список узлов для проверки, сортировки и экспорта |
| Сохранить подписку для обновлений | **Добавить подписку в конфигурацию**<br>► Добавить подписки | Адрес источника в YAML. Используйте встроенный шаблон FlClash. |

Нажмите кнопку под полем ввода. Проверьте отчёт, выберите формат экспорта и просмотрите результат перед скачиванием.

<details>
<summary><b>Ветка и путь к файлу</b></summary>

Для ссылки на корень репозитория введите ветку и путь отдельно. Например, для файла из папки configs в ветке main заполните поля так.

- Ветка → `main`
- Путь к файлу от корня репозитория → `configs/list.txt`

Если у вас есть прямая ссылка на файл, вставьте её целиком.

</details>

<details>
<summary><b>Снимки экрана</b></summary>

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

## 📲 Профили и инструкции

На странице установки INCY и Happ выберите язык вверху. QR-код и кнопка «Поделиться» сохраняют язык и выбранное приложение.

| Платформа | Действие |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=ru) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=ru) |
| Throne | [Throne · Профили и инструкции](./Throne/Throne.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| Редактор профилей | [Редактировать профиль INCY или Happ](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**Телефон** — Выберите приложение. Если оно не открылось, воспользуйтесь кнопкой на странице установки.

В Windows скопируйте профиль и вставьте его в выбранное приложение.

<details>
<summary><b>Скопировать адрес профиля или файла</b></summary>

**INCY**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=ru
```

**Happ**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=ru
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
<summary><b>Подробности установки</b></summary>

<p align="center">
  <img src="media/install-page.png" alt="Страница установки профиля" width="280">
</p>

* 🔀 **Переключатель INCY / Happ:** Выбор запоминается. Приложение можно сразу указать в ссылке — `install.html?app=incy` или `install.html?app=happ`.
* 📱 **QR-код для телефона:** На ПК код показан сразу — наведите камеру смартфона, откроется страница, а следом приложение. Нажатие на код разворачивает его на весь экран. *(Сама ссылка-конфиг весит десятки килобайт и в QR не помещается, поэтому в коде зашит адрес страницы.)*
* 🚀 **Автозапуск на телефоне:** Если приложение указано в ссылке, страница сама открывает его после загрузки профиля. Не открылось — появится подсказка со ссылкой на установку клиента.
* 🌐 **Два источника:** Профиль загружается параллельно с GitHub и зеркала jsDelivr, приоритет у GitHub как у самого свежего.
* 💾 **Работает без GitHub:** Последняя загруженная версия кэшируется на устройстве и подставляется, если GitHub недоступен.
* 🏷️ **Видно, что ставите:** Название профиля и дата обновления читаются прямо из ссылки-конфига.
* 💻 **На ПК с Windows — через буфер обмена:** Полная ссылка-профиль длиннее, чем Windows может передать программе, поэтому кнопка копирует профиль, а страница показывает, куда его вставить в приложении. На телефоне всё по-прежнему в одно касание. Полная ссылка также доступна через «Копировать» и поле для ручного импорта.
* 🔒 **Zero-Dependency:** Один HTML-файл без внешних библиотек (собственный генератор QR) и со строгой CSP — страница только скачивает профиль и ничего никуда не отправляет.

</details>

<details>
<summary><b>🔮 INCY Config Tool (Ultimate PWA)</b></summary>

Помимо глобального конвертера, в проекте доступна **специальная автономная среда разработки (IDE) для мобильных устройств**, предназначенная для хирургической правки профилей маршрутизации `incy://` и `happ://` прямо "на ходу".

* 📱 **Zero-Dependency & PWA:** Состоит из 1 файла. Не использует внешних библиотек. Работает 100% локально даже без интернета (можно вынести на рабочий стол телефона как нативное приложение).
* 🪄 **Обертка INCY-MINI:** Уникальный системный алгоритм сжатия ссылок (в 5+ раз) для обхода лимитов Telegram/WhatsApp на длину сообщений (с последующей авто-распаковкой).
* 🚀 **Direct Deep-Link:** Возможность запустить измененный профиль прямо из браузера в клиент одним тапом.
* 🧠 **Mobile Smart Editor:** Автоотступы (как в VS Code), локатор синтаксических ошибок JSON с автопрокруткой, Undo-перехватчик, менеджер форматов и полная история изменений профилей.

👉 **[Запустить INCY Config Tool](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)**

</details>

<details>
<summary><b>🎯 Готовые пресеты</b></summary>

<table width="100%">
<thead><tr><th align="left">Платформа</th><th align="left">Конфигурация</th><th align="left">Ссылка для импорта</th></tr></thead>
<tbody>
<tr>
  <td>👑 <b>Throne</b><br><i>(Desktop Client)</i></td>
  <td>Идеальное разделение трафика (Госуслуги, банки РФ напрямую, заблокированное — через VPN). Вшит блокировщик рекламы.</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/Throne/Throne_INSTALL.DEEPLINK">Throne · Deep Link</a><br>
    <a href="./Throne/Throne.md">📄 Просмотр описания</a>
  </td>
</tr>
<tr>
  <td>📱 <b>Happ (Routing)</b></td>
  <td>Оптимизировано для Крыма, СевГУ, вшит AdBlock</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=ru">⚡ Быстрая установка (1 клик)</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/HAPP/DEFAULT.json">📄 Просмотр кода (JSON)</a>
  </td>
</tr>
<tr>
  <td>📱 <b>INCY (Routing)</b></td>
  <td>Оптимизировано для Крыма, СевГУ, вшит AdBlock</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=ru">⚡ Быстрая установка (1 клик)</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/INCY/DEFAULT.json">📄 Просмотр кода (JSON)</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(VPS Routing)</i></td>
  <td>Чистый блок правил маршрутизации (Direct / Proxy / Block) для развертывания на VPS-серверах</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/refs/heads/main/MIHOMO/routing.yaml">⚡ Скопировать RAW (routing.yaml)</a><br>
    <a href="https://github.com/JINXPIL/flclash-converter/blob/main/MIHOMO/routing.yaml">📄 Просмотр файла</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(Full Config)</i></td>
  <td>v79.0 Ultimate (Защита от DPI-анализаторов, строгий TLS)</td>
  <td><a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/ULTIMATE.yml">🔗 Импорт YML Конфига</a></td>
</tr>
</tbody>
</table>

</details>

[↑ Наверх](#top)

<a name="formats"></a>

## 📂 Форматы импорта

- **Ссылки на файлы** · GitHub, GitLab, Codeberg, Gitea, SourceHut, Bitbucket
- **Другие источники** · GitHub Gist, Pastebin, Rentry, Dropbox
- **Файлы и текст** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

| Протокол | Ссылка начинается с |
| --- | --- |
| VLESS / VMess | `vless://` · `vmess://` |
| Trojan | `trojan://` |
| Hysteria2 | `hysteria2://` · `hy2://` |
| Shadowsocks / ShadowsocksR | `ss://` · `ssr://` |

<a name="faq"></a>

## 💡 Вопросы

<details>
<summary><b>Почему ссылка не загружается?</b></summary>

Для удалённого файла действуют ограничения в 12 МБ и 15 секунд на загрузку. Если браузер блокирует запрос из-за CORS, скачайте файл самостоятельно и откройте его в приложении.

</details>

<details>
<summary><b>Почему добавилось меньше узлов, чем в файле?</b></summary>

При импорте совпадение протокола, сервера и порта считается дубликатом. На экране видны первые 300 карточек. Это ограничение отображения, а не размера списка.

</details>

<details>
<summary><b>Что делать, если проверка не дала ответа?</b></summary>

Некоторые серверы не отвечают на запросы браузера. Проверьте узел в клиенте перед удалением.

</details>

<details>
<summary><b>Какой файл выбрать для FlClash?</b></summary>

Для телефона или ПК выберите YAML с TUN, для роутера — YAML без TUN. Перед импортом проверьте содержимое файла.

</details>

<details>
<summary><b>Куда делись встроенные подписки?</b></summary>

В версии 17.09 добавляйте нужные источники вручную. Перед обновлением сохраните их адреса.

</details>

<details>
<summary><b>Данные и сетевые запросы</b></summary>

Разбор данных выполняется в браузере. Страница загружает зависимости и проверяет версии через GitHub. Загрузка ссылок и проверка узлов обращаются к соответствующим серверам. При определении страны адрес узла передаётся GeoJS. Не публикуйте приватные ссылки, QR-коды и журналы.

</details>

[↑ Наверх](#top)

<a name="changes"></a>

## ✨ Что изменилось в v17.11

- В APK встроены обработка YAML и создание QR-кодов. Для загрузки подписок нужен интернет и HTTPS. Файлы открываются и сохраняются через системное меню Android.
- Сборки INCY Tool для компьютера доступны для проверки через GitHub Actions. Это отдельное приложение.

[Все релизы](https://github.com/JINXPIL/flclash-converter/releases)

### 📦 Файлы релиза

Для запуска в браузере скачайте нужный HTML в разделе **Assets**. В ZIP находятся все три страницы, профили, шесть README и инструкции Throne.

- `Network-Builder-17.19.5.html` · Network Builder
- `INCY_Tool.html` · INCY Config Tool
- `install.html` · INCY / Happ
- `Network-Builder-v17.19.5.zip` · HTML + JSON + YAML + README

Профили JSON, ссылки DEEPLINK, конфигурации Mihomo и архив исходников Tauri доступны отдельно. Контрольные суммы приведены в `SHA256SUMS.txt`. Установщики доступны, только если они подготовлены для этой версии.

[Подготовка релиза (RU)](./RELEASING.md)

<a name="clients"></a>

## 📱 Клиенты

<details>
<summary><b>💻 Desktop (Win/Mac/Linux)</b></summary>

* [Throne](https://github.com/throneproj/Throne) — 👑 Мощный современный наследник NekoRay с расширенным функционалом и кроссплатформенностью. **(Рекомендуем)**
* [Happ](https://www.happ.su/main) — Кроссплатформенная десктопная версия.
* [v2RayTun](https://v2raytun.com/) — Высокоскоростной и безопасный клиент на базе ядра Xray Core.
* [v2rayN](https://github.com/2dust/v2rayN) — Мощный настраиваемый клиент для Windows.
* [FlClash](https://github.com/chen08209/FlClash) — Минималистичный и быстрый GUI.
* [Karing](https://github.com/KaringX/karing)
* [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)
* ~~[NekoRay](https://github.com/MatsuriDayo/nekoray)~~ *(Устарел, используйте Throne)*
</details>

<details>
<summary><b>🤖 Android</b></summary>

* [v2RayTun](https://v2raytun.com/) — Высокоскоростной и безопасный клиент на базе ядра Xray Core.
* [FlClash](https://github.com/chen08209/FlClash) — Основной кроссплатформенный клиент.
* [Incy](https://incy.cc/) — Современный быстрый клиент с импортом в одно касание.
* [Happ](https://www.happ.su/main) — Прокси-утилита для удобной работы со списками серверов.
* [Exclave](https://github.com/ExclaveNetwork/Exclave) — Современный и актуальный аналог NekoBox со знакомым интерфейсом.
* [Sing-box](https://github.com/SagerNet/sing-box) — Официальное чистое ядро для продвинутой конфигурации.
* [Hiddify App](https://github.com/hiddify/hiddify-app) — Универсальный клиент под любые типы конфигураций.
* [v2rayNG](https://github.com/2dust/v2rayNG) — Стабильное классическое решение для ядра Xray.
* [Karing](https://github.com/KaringX/karing) — Функциональный графический интерфейс.
* [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)
* ~~[NekoBox For Android](https://github.com/MatsuriDayo/NekoBoxForAndroid)~~ *(Устарел)*
</details>

<details>
<summary><b>🍏 iOS</b></summary>

* [v2RayTun](https://v2raytun.com/) — Высокоскоростной и безопасный клиент на базе ядра Xray Core.
* [Incy](https://incy.cc/) — Отличный современный клиент в App Store.
* [Happ](https://www.happ.su/main) — Комфортная утилита для прокси.
* [Karing](https://apps.apple.com/us/app/karing/id6472431552)
* [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968)
* [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)
* [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475)
* [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)
</details>

[↑ Наверх](#top)

<a name="tools"></a>

## 🧰 Инструменты и справка

<p align="center">
  🛠️ <b>Экосистема проектов автора:</b><br>
  🚀 <a href="https://github.com/JINXPIL/xui-bootstrap"><b>xui-bootstrap</b></a> — <i>Автоматический деплой 3x-ui + VLESS Reality + BBR + Anti-Leak на чистый VPS за 1 минуту</i><br>
  🤖 <a href="https://github.com/JINXPIL/json-yaml-ai"><b>JSON-YAML-AI</b></a> — <i>Интеллектуальный анализатор и валидатор конфигураций прокси-сетей</i>
</p>

<details>
<summary><b>🚦 Что внутри маршрутизации (Правила)</b></summary>

Надежный "хирургический" сплит-туннелинг, чтобы нужные ресурсы летали без задержек, а заблокированные — открывались через прокси.

<table width="100%">
<tbody>
<tr>
  <td>🔴 <b>BLOCK (Блокировка)</b></td>
  <td>Реклама, трекеры, телеметрия (экономим трафик сервера и ресурсы устройства)</td>
</tr>
<tr>
  <td>🟢 <b>DIRECT (Напрямую)</b></td>
  <td>Крымские провайдеры, СевГУ, Банки РФ, Госуслуги (идеально низкий пинг, нет блокировок от банков за подозрительные IP)</td>
</tr>
<tr>
  <td>🔵 <b>PROXY (Через VPN)</b></td>
  <td>YouTube, Instagram, ChatGPT, зарубежные CDN и весь остальной заблокированный трафик</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🛡️ Настройки DNS</b></summary>

<table width="100%">
<thead><tr><th align="center">Назначение</th><th align="left">Сервер</th><th align="left">Зачем</th></tr></thead>
<tbody>
<tr>
  <td align="center">🏠 <b>DIRECT (РФ/Крым)</b></td>
  <td><a href="https://dns.yandex.ru/">Яндекс DNS</a> <code>77.88.8.8</code></td>
  <td>Быстрый резолв внутренних ресурсов, низкий пинг в РФ, работает без включенного VPN.</td>
</tr>
<tr>
  <td align="center">🌍 <b>PROXY (За рубеж)</b></td>
  <td><a href="https://developers.cloudflare.com/1.1.1.1/">Cloudflare</a> / <a href="https://developers.google.com/speed/public-dns/">Google</a></td>
  <td>Надежный резолвинг для проксируемого трафика, защита от подмены DNS ответов от местных провайдеров.</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🤝 Альтернативные базы маршрутизации</b></summary>

Если вы ищете другие варианты баз для сплит-туннелирования от комьюнити:
* [Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing) — Отличный проект от *hydraponique* с регулярными обновлениями готовых конфигураций и правил маршрутизации под **INCY, HAPP** и **Clash Meta**.

</details>

<details>
<summary><b>🖥️ Серверная инфраструктура: xui-bootstrap</b></summary>

Поднимаете собственный сервер под наши профили и клиенты? Автоматизируйте развёртывание нод:

* 🚀 **[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)** — Скрипт полного автодеплоя панели **3x-ui** на чистые VPS (Ubuntu 22.04 / 24.04, Debian 11 / 12) за 60 секунд.
  * **Reality & Self-steal:** Автоматическая валидация доноров на TLS 1.3 + H2 и сопоставление ASN.
  * **High-Speed Network:** Тюнинг `sysctl`, активация алгоритма **BBR + fq** и включение MTU Probing.
  * **Безопасность:** Изоляция веб-панели (доступ через SSH-туннель), фаервол UFW и Fail2ban от брутфорса.
  * **Anti-Leak:** Блокировка российских доменов и подсетей (`geoip:ru`) на уровне ядра Xray для защиты от утечек.

</details>

<details>
<summary><b>🛡️ Альтернативные инструменты (DPI Bypass & Proxy)</b></summary>

*Если стандартные VPN-протоколы полностью блокируются оператором или ТСПУ, используйте локальный обход глубокого анализа пакетов или специализированные прокси-туннели:*

* [Zapret](https://github.com/bol-van/zapret) — Мощнейший и самый гибкий инструмент для глубокого обхода DPI на уровне системы.
* [Zapret2](https://github.com/bol-van/zapret2) — Обновленная и экспериментальная ветка скриптов мощнейшего обхода от `bol-van`.
* [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) — Оптимизированные и настроенные готовые скрипты обхода под конкретные популярные сервисы.
* [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) — Проверенное классическое решение для локального запуска на Windows.
* [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) — Инструмент для проксирования Telegram через WebSockets (гарантирует стабильную работу мессенджера в условиях суровых блокировок).

</details>

<details>
<summary><b>🌐 Обход «Белых списков» (TURN & WebRTC туннелирование)</b></summary>

*Решения для развертывания на VPS в условиях жестких сетевых ограничений и работы интернета строго по «белым спискам». Инструменты инкапсулируют и маскируют произвольный сетевой трафик (WireGuard, Hysteria, TCP) под легитимные медиапотоки видеозвонков и конференций (VK Звонки, Яндекс Телемост, WebRTC/SFU):*

* [csqtt](https://github.com/amurcanov/csqtt) — Высокопроизводительный сервер и Android-приложение для создания защищённого туннеля поверх TURN/RTP с маскировкой под медиатрафик голосовых/видеозвонков.
* [olcrtc](https://github.com/openlibrecommunity/olcrtc) — Зашифрованный TCP-over-WebRTC туннель, маскирующий подключение к VPS под стандартное участие в WebRTC/SFU видеоконференциях доверенных платформ.
* [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) — Good TURN: Серверный и клиентский проксификатор для проброса WireGuard / Hysteria через TURN-серверы VK Звонков и Яндекс Телемоста (DTLS 1.2 поверх STUN).
* [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android) — Клиентское Android-приложение (WDTT) для туннелирования WireGuard на личный VPS через промежуточные медиарелеи VK TURN.

</details>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-544500?style=flat-square" alt="JavaScript"> <img src="https://img.shields.io/badge/JSON-263244?style=flat-square" alt="JSON"> <img src="https://img.shields.io/badge/YAML-CB171E?style=flat-square" alt="YAML">
</p>

### ⭐ Поддержка проекта

**Если Network Builder ULTRA, мобильный INCY Tool или наши профили помогли вам, не забудьте поставить звезду! Это очень мотивирует развивать проект дальше.** :star2:

[![Star History Chart](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Наверх](#top)
