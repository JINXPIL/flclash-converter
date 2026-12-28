<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md"><b>🇷🇺 Русский</b></a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md">🇪🇸 Español</a>
</p>

<h1 align="center">⚡ Network Builder &amp; INCY Tool</h1>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/%D0%9E%D1%82%D0%BA%D1%80%D1%8B%D1%82%D1%8C%20%D0%B2%20%D0%B1%D1%80%D0%B0%D1%83%D0%B7%D0%B5%D1%80%D0%B5-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Открыть в браузере"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/%D0%A1%D0%BA%D0%B0%D1%87%D0%B0%D1%82%D1%8C%20%D1%80%D0%B5%D0%BB%D0%B8%D0%B7-263244?style=for-the-badge&logo=github&logoColor=white" alt="Скачать релиз"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=ru"><img src="https://img.shields.io/badge/%D0%A3%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%D1%84%D0%B8%D0%BB%D1%8C-08795C?style=for-the-badge&logo=github&logoColor=white" alt="Установить профиль"></a>
</p>

<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=%D0%92%D0%B5%D1%80%D1%81%D0%B8%D1%8F" alt="Версия"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=%D0%97%D0%B0%D0%B3%D1%80%D1%83%D0%B7%D0%BA%D0%B8" alt="Загрузки"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=%D0%97%D0%B2%D1%91%D0%B7%D0%B4%D1%8B" alt="Звёзды"></a>
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=ru">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=ru">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">Все релизы</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">Сообщить об ошибке</a>
</p>

<p align="center">
  <a href="#profiles">Профили</a> · <a href="#start">Быстрый старт</a> · <a href="#editor">Как отредактировать файл</a> · <a href="#download">Какой файл скачать</a><br>
  <a href="#formats">Форматы</a> · <a href="#clients">Клиенты</a> · <a href="#faq">Вопросы</a> · <a href="#changes">Обновления и данные</a> · <a href="#stars">⭐ История звёзд</a>
</p>

**Хотите использовать готовый профиль JINXPIL?** Откройте [страницу профилей](https://jinxpil.github.io/flclash-converter/install.html?lang=ru). Если у вас свои файлы или нужно изменить настройки, выберите редактор ниже.

| Открыть в браузере | Когда выбрать |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | Собрать конфигурацию из ссылок или файлов, проверить список узлов и выгрузить YAML для FlClash или JSON для Xray. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | Открыть профиль INCY или HAPP, отредактировать JSON и сохранить файл или ссылку. |

### Чем отличаются инструменты

Для разовой конвертации достаточно конвертера. **Network Builder** полезен, когда в нескольких файлах есть повторы. Перед экспортом можно убрать дубликаты, проверить задержку и просмотреть результат.

Текстовый редактор удобен для правки JSON. **INCY Tool** также умеет разобрать ссылку на профиль и собрать её заново после правок. Обе программы готовят файлы. Подключение выполняет отдельное приложение, например FlClash, INCY или Happ.

Узел — одна запись о сервере. Подписка — адрес, по которому клиент получает список узлов. Профиль задаёт правила работы клиента. Сам по себе профиль не даёт доступ к серверу.

<a name="profiles"></a>

## Что даёт пресет JINXPIL для INCY и Happ

**Пресет — готовый набор правил для клиента.** Подписка даёт список серверов, а пресет определяет, как приложение обрабатывает обращения к разным адресам. Он полезен, если вы хотите перенести знакомые настройки на другой телефон или использовать одинаковые правила в INCY и Happ без ручного ввода каждого адреса.

| Что меняется | Пример из текущего профиля |
| --- | --- |
| Локальная сеть | Для адресов вроде `localhost` и `home.arpa` задан прямой маршрут. Это полезно, когда вы открываете домашнюю панель управления. |
| Фильтрация | Часть рекламных доменов попадает под блокировку. Реклама с того же адреса, что и содержимое страницы, может остаться. |
| DNS | Профиль задаёт службы, которые переводят имена сайтов в IP-адреса. После применения их выбор может отличаться от ваших прежних настроек. |

**Устанавливать необязательно.** Если у вас свои правила или рабочий DNS, сначала сохраните текущий профиль и сравните настройки. При проблемах вернитесь к сохранённой копии. Пресет не предоставляет сервер и не гарантирует прирост скорости.

**Посмотреть правила до импорта** · [INCY JSON](./INCY/DEFAULT.json) · [Happ JSON](./HAPP/DEFAULT.json)

### Зачем отдельная страница профилей

По одной ссылке можно посмотреть название и дату профиля, выбрать приложение и передать страницу с ПК на телефон. Если автор обновит профиль по тому же адресу, вам не придётся искать новое вложение в переписке. Проверьте дату перед импортом.

На странице установки INCY и Happ выберите язык вверху. QR-код и кнопка «Поделиться» сохраняют язык и выбранное приложение.

| Платформа | Действие |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=ru) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=ru) |
| Throne | [Throne · Профили и инструкции](./Throne/Throne.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| Редактор профилей | [Редактировать профиль INCY или Happ](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**Поделиться** · Поделиться ссылкой на эту страницу

**Копировать** · Скопировать ссылку на профиль для ручного импорта

**QR** · Наведите камеру телефона на код. Откроется эта страница, затем приложение. В коде адрес страницы, поэтому сканер внутри INCY или Happ не подойдёт.

**Windows** · Если Windows не может открыть длинную ссылку, зелёная кнопка скопирует профиль. Вставьте его в приложении.

Если загрузка не удалась, страница использует последнюю копию, сохранённую на устройстве.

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

[↑ Наверх](#top)

<a name="start"></a>

## 🚀 Быстрый старт

### Network Builder

<a href="./media/builder-pc-ru.png"><img src="./media/builder-pc-ru.png" alt="Network Builder · Компьютер" width="100%"></a>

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

### INCY Tool

<a href="./media/incy-pc-ru.png"><img src="./media/incy-pc-ru.png" alt="INCY Tool · Компьютер" width="100%"></a>

Вставьте ссылку, Base64 или JSON в поле исходника и нажмите «Распознать». Проверьте название, внесите правки и сохраните их. В разделе экспорта выберите INCY или HAPP. Для приложения скопируйте полную ссылку. Сокращённая MINI открывается в INCY Tool. Для резервной копии скачайте JSON.

<a name="editor"></a>

## Как отредактировать файл

1. В любой программе нажмите **Вкладки** → **Открыть** и выберите JSON, YAML или текстовый файл. Если текст уже в основном окне, нажмите **Из редактора**, чтобы создать копию во вкладке.
2. Внесите правки и нажмите **Проверить**. На телефоне дополнительные команды находятся в меню **☰**.
3. **Скачать** сохраняет отдельный файл. **Применить** после подтверждения заменяет текст в основном редакторе содержимым вкладки.

`Ctrl+F` Поиск и замена · `Ctrl+G` К строке · `Ctrl+Enter` Проверка

Чтобы сравнить изменения или вернуть предыдущий вариант, откройте «Версии» рядом с кнопкой «Вкладки».

**Настройка редактора** · **Aa** меняет размер текста, **⚙** настраивает панель команд и резервные копии. В меню оформления можно выбрать AMOLED или Frutiger Aero.

<details>
<summary><b>Пример без личных данных</b></summary>

Для пробы откройте «Вкладки», создайте документ JSON и вставьте пример. Замените Demo своим названием, нажмите «Проверить» и скачайте копию. Основной документ останется прежним.

```json
{
  "Name": "Demo"
}
```

</details>

### Масштаб и работа с телефона

Нажмите кнопку с процентами или **Aa** в редакторе. Галочка **Версия для ПК** включает широкую страницу с подгонкой под экран. Ползунки отдельно меняют масштаб и шрифт. **По ширине** возвращает автоматический масштаб.

На Android отправьте текст или файл через «Поделиться». В редакторе нажмите × на вкладке, чтобы закрыть её, или ↶ рядом с вкладками, чтобы вернуть последнюю закрытую. Открытые документы по умолчанию сохраняются локально без шифрования.

На телефоне кнопка **Aa** внизу меняет шрифт, перенос и нумерацию строк. **⛶** скрывает панели, а **☰** открывает команды и список документов даже при открытой клавиатуре.

<p align="center">
<a href="./media/builder-phone-ru.png"><img src="./media/builder-phone-ru.png" alt="Network Builder · Телефон · AMOLED" width="38%"></a>
<a href="./media/incy-phone-ru.png"><img src="./media/incy-phone-ru.png" alt="INCY Tool · Телефон · Frutiger Aero" width="38%"></a>
</p>

[↑ Наверх](#top)

<a name="download"></a>

## Какой файл скачать

В разделе [Assets](https://github.com/JINXPIL/flclash-converter/releases/latest) ищите имя нужной программы и свою платформу. Например, для переносимой версии INCY Tool на Windows x64 выберите файл, который начинается с `INCY-Tool-` и заканчивается на `-Windows-x64.exe`.

| Система | Файл |
| --- | --- |
| Android 8+ | `.apk` · Один APK на приложение |
| Windows · x64, ARM64, x86 | `.msi` (установка) · `.exe` (переносимая версия) |
| Linux · x64, ARM64 | `.deb` · `.AppImage` (только x64) |
| macOS · Intel | `-macOS-x64.dmg` |
| macOS · Apple Silicon | `-macOS-arm64.dmg` |

**Браузер / PWA** · При первом запуске нужен интернет. Для быстрого доступа выберите «Установить приложение» или «На экран Домой» в меню браузера, если этот пункт доступен.

**[Docker](./docker/README.md) · AMD64 / ARM64**

В папке проекта выполните `docker compose up -d --build --wait` → [localhost:8080](http://localhost:8080/)

<details>
<summary><b>Установка и обновление</b></summary>

В настольных сборках с 17.17 кнопка **Обновить** проверяет GitHub Releases. Сохраните работу перед подтверждением. Приложение сверяет SHA-256 с данными GitHub и открывает MSI, DMG или DEB. Завершите установку в системе. Для AppImage откроется папка с новым файлом.

Переносимая версия Windows с 17.18.0 после подтверждения заменяет проверенный EXE по прежнему пути и перезапускается. Для перехода с 17.17.x скачайте новый EXE один раз вручную. Имя файла сохраняется, поэтому версию смотрите в окне приложения.

</details>

<details>
<summary><b>Файлы релиза</b></summary>

Для запуска в браузере скачайте нужный HTML в разделе **Assets**. В ZIP находятся все три страницы, профили, шесть README и инструкции Throne.

- `Network-Builder-X.Y.Z.html` · Network Builder
- `INCY_Tool.html` · INCY Tool
- `install.html` · INCY / Happ
- `Network-Builder-vX.Y.Z.zip` · HTML + JSON + YAML + README

Профили JSON, ссылки DEEPLINK, конфигурации Mihomo и архив исходников Tauri доступны отдельно. Контрольные суммы приведены в `SHA256SUMS.txt`. Установщики доступны, только если они подготовлены для этой версии.

[Подготовка релиза (RU)](./RELEASING.md)

</details>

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

<a name="clients"></a>

<details>
<summary><b>Клиенты</b></summary>

**💻 Desktop (Win/Mac/Linux)** · [Throne](https://github.com/throneproj/Throne) · [Happ](https://www.happ.su/main) · [v2RayTun](https://v2raytun.com/) · [v2rayN](https://github.com/2dust/v2rayN) · [FlClash](https://github.com/chen08209/FlClash) · [Karing](https://github.com/KaringX/karing) · [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)

**🤖 Android** · [v2RayTun](https://v2raytun.com/) · [FlClash](https://github.com/chen08209/FlClash) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Exclave](https://github.com/ExclaveNetwork/Exclave) · [Sing-box](https://github.com/SagerNet/sing-box) · [Hiddify App](https://github.com/hiddify/hiddify-app) · [v2rayNG](https://github.com/2dust/v2rayNG) · [Karing](https://github.com/KaringX/karing) · [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)

**🍏 iOS** · [v2RayTun](https://v2raytun.com/) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Karing](https://apps.apple.com/us/app/karing/id6472431552) · [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968) · [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) · [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475) · [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)

</details>

[↑ Наверх](#top)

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

<a name="changes"></a>

## Обновления и данные

**Перед обновлением** сохраните важные документы в файлы. Устанавливайте новую версию поверх старой. Удаление приложения или очистка данных сайта может стереть локальные черновики и историю.

**Пакет ещё не опубликован?** Файлы появляются по мере завершения сборок. Проверьте систему, архитектуру и расширение в [релизе](https://github.com/JINXPIL/flclash-converter/releases/latest). Если нужного файла нет, проверьте [статус сборки](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) и повторите позже.

**Конфиденциальность.** Браузер обрабатывает текст локально. Проверка обновлений обращается к GitHub, загрузка ссылок и проверка узлов — к соответствующим серверам. При определении страны адрес узла передаётся GeoJS. Перед отправкой отчёта скройте ключи, частные ссылки и QR-коды.

[JINXPIL](https://github.com/JINXPIL) · [История выпусков](https://github.com/JINXPIL/flclash-converter/releases) · [Подготовка релиза](./RELEASING.md)

<a name="stars"></a>

## ⭐ История звёзд

[![История звёзд](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Наверх](#top)
