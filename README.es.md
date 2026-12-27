<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md"><b>🇪🇸 Español</b></a>
</p>

<h1 align="center">⚡ Network Builder v17.19.5 ULTRA</h1>

<p align="center">
  Network Builder crea configuraciones para FlClash y otros clientes a partir de enlaces, archivos y suscripciones. Puedes revisar y editar el resultado en el navegador.
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/Abrir%20en%20el%20navegador-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Abrir en el navegador"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/Descargar%20versi%C3%B3n-263244?style=for-the-badge&logo=github&logoColor=white" alt="Descargar versión"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=es"><img src="https://img.shields.io/badge/Instalar%20perfil-08795C?style=for-the-badge&logo=github&logoColor=white" alt="Instalar perfil"></a>
</p>

### Aplicaciones e instalación

[Network Builder ↗](https://jinxpil.github.io/flclash-converter/) · [INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) · **[Descargar aplicaciones](https://github.com/JINXPIL/flclash-converter/releases/latest)**

| Web / PWA | Android | Windows x64 · ARM64 · x86 | Linux x64 · ARM64 | macOS Intel · Apple Silicon |
|---|---|---|---|---|
| Network Builder | APK | EXE · MSI | DEB · AppImage (x64) | DMG |
| INCY Tool | APK | EXE · MSI | DEB · AppImage (x64) | DMG |

**Docker · AMD64 / ARM64**

Ejecuta `docker compose up -d --build --wait` en la carpeta del proyecto y abre [localhost:8080](http://localhost:8080/).

Abre la versión web y elige Instalar aplicación o Añadir a la pantalla de inicio en el navegador. La primera visita requiere conexión.


<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=Versi%C3%B3n" alt="Versión"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=Descargas" alt="Descargas"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=Estrellas" alt="Estrellas"></a><br>
  <a href="https://jinxpil.github.io/flclash-converter/">Network Builder</a> · <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html">INCY Config Tool</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=es">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=es">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">Todas las versiones</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">Informar de un error</a>
</p>

<p align="center">
  <a href="#start"><b>Primeros pasos</b></a> · <a href="#profiles"><b>Perfiles</b></a> · <a href="#formats"><b>Formatos</b></a> · <a href="#clients"><b>Aplicaciones</b></a> · <a href="#faq"><b>Preguntas</b></a> · <a href="#changes"><b>Novedades</b></a> · <a href="#tools"><b>Herramientas y referencias</b></a>
</p>
**Pestañas** abre el editor JSON, YAML y texto. **Aplicar** pasa el documento al editor principal tras confirmar. **☰** muestra los comandos y **⚙** las opciones de copias, barra, tema y ahorro de recursos. Ctrl+F busca y reemplaza, Ctrl+G salta a una línea y Ctrl+Enter comprueba la sintaxis. Las pestañas se guardan localmente sin cifrar por defecto. Exporta los archivos importantes. Android admite texto y archivos compartidos.


### 📱 Android 8 o posterior

En **Modo PC**, elige un panel a la izquierda. En pantallas anchas se abre junto al editor. Pulsa **Código** para ocultarlo. En Builder, **Ajustar líneas** solo cambia la visualización del texto. Puedes ampliar el editor a pantalla completa. Guarda los cambios, pulsa **Actualizar** y confirma en Android. Si tienes una versión anterior a 17.15, instala primero el nuevo APK manualmente sobre la versión anterior.

Pulsa el porcentaje o **Aa**. **Sitio de escritorio** ajusta la página ancha a la pantalla. Ajusta la escala y la letra por separado o pulsa **Ajustar al ancho**.

Desde 17.17, **Actualizar** en el ordenador consulta GitHub Releases. Guarda los cambios antes de confirmar. La aplicación comprueba el SHA-256 de GitHub y abre el MSI, DMG o DEB. Termina la instalación en el sistema. Para AppImage se abre la carpeta con el nuevo archivo.

Desde 17.18.0, la versión portátil de Windows sustituye el EXE verificado en su ubicación tras confirmar y se reinicia. Desde 17.17.x descarga el EXE manualmente una vez. El nombre se conserva, así que consulta la versión en la aplicación.

Desde 17.17.1, las aplicaciones de Android y escritorio guardan la entrada y el borrador localmente y comprueban el guardado antes de actualizar. Instala sobre la versión anterior sin desinstalar ni borrar datos. En 17.17, exporta primero los documentos importantes.

**[Descargar para Android](https://github.com/JINXPIL/flclash-converter/releases/latest)** · `Network-Builder-17.19.5.apk`

La versión 17.11 se instala por separado del APK 17.05. Guarda tus datos en la aplicación anterior antes de cambiar. No se transfieren automáticamente.

Si la versión no incluye un APK, usa la versión web.

<a name="start"></a>

## 🚀 Primeros pasos

Arrastra un archivo al campo de entrada o pega un enlace por línea. Para un enlace a la raíz del repositorio, indica la rama y la ruta del archivo.

| ¿Qué quieres hacer? | Modo de procesamiento | Resultado |
| --- | --- | --- |
| Seleccionar y editar nodos | **Descargar y extraer nodos**<br>► Importar nodos | Una lista de nodos para probar, ordenar y exportar |
| Conservar una suscripción para recibir actualizaciones | **Añadir la suscripción a la configuración**<br>► Añadir suscripciones | La URL de origen en YAML. Usa una plantilla integrada de FlClash. |

Pulsa el botón debajo del campo de entrada. Consulta el informe, elige el formato de exportación y revisa el resultado antes de descargarlo.

<details>
<summary><b>Rama y ruta del archivo</b></summary>

Si tienes la URL raíz del repositorio, indica la rama y la ruta por separado. Ejemplo para un archivo de la carpeta configs en la rama main.

- Rama → `main`
- Ruta desde la raíz del repositorio → `configs/list.txt`

Si tienes un enlace directo al archivo, pégalo completo.

</details>

<details>
<summary><b>Capturas de pantalla</b></summary>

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

## 📲 Perfiles y guías

Elige el idioma en la parte superior de la página de instalación de INCY y Happ. El código QR y el botón Compartir mantienen el idioma y la aplicación elegidos.

| Plataforma | Acción |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=es) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=es) |
| Throne | [Throne · Perfiles y guías](./Throne/Throne.es.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| Editor de perfiles | [Editar un perfil de INCY o Happ](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**Móvil** — Elige tu aplicación. Si no se abre, pulsa el botón de la página de instalación.

En Windows, copia el perfil y pégalo en la aplicación.

<details>
<summary><b>Copiar la URL de un perfil o archivo</b></summary>

**INCY**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=es
```

**Happ**

```text
https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=es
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
<summary><b>Detalles de instalación</b></summary>

<p align="center">
  <img src="media/install-page.png" alt="Página de instalación del perfil" width="280">
</p>

* 🔀 **Selector INCY / Happ:** Su elección se recuerda. La aplicación puede indicarse directamente en el enlace — `install.html?app=incy` o `install.html?app=happ`.
* 📱 **Código QR para el móvil:** En el ordenador el código se muestra de inmediato: apunte la cámara del teléfono, se abrirá la página y después la aplicación. Al tocar el código se muestra a pantalla completa. *(El enlace de configuración pesa decenas de kilobytes y no cabe en un QR, por eso el código contiene la dirección de la página.)*
* 🚀 **Apertura automática en el móvil:** Si la aplicación viene indicada en el enlace, la página la abre sola tras cargar el perfil. Si no se abre, aparece un aviso con un enlace para instalar el cliente.
* 🌐 **Dos fuentes:** El perfil se descarga en paralelo desde GitHub y el espejo jsDelivr, con prioridad para GitHub por ser el más actualizado.
* 💾 **Funciona sin GitHub:** La última versión descargada se guarda en el dispositivo y se usa si GitHub no está disponible.
* 🏷️ **Sepa lo que instala:** El nombre del perfil y la fecha de actualización se leen directamente del enlace de configuración.
* 💻 **En PC con Windows, por el portapapeles:** El enlace completo del perfil es más largo de lo que Windows puede pasar a una aplicación, así que el botón copia el perfil y la página indica dónde pegarlo en la aplicación. En el móvil sigue siendo un solo toque. El enlace completo también está disponible con «Copiar» y en un campo para importarlo manualmente.
* 🔒 **Zero-Dependency:** Un único archivo HTML sin librerías externas (generador QR propio) y con una CSP estricta: la página solo descarga el perfil y no envía nada a ningún sitio.

</details>

<details>
<summary><b>🔮 INCY Config Tool (Ultimate PWA)</b></summary>

Además del conversor global, el proyecto incluye un **entorno de desarrollo (IDE) autónomo para dispositivos móviles**, diseñado para la edición quirúrgica de perfiles de enrutamiento `incy://` y `happ://` sobre la marcha.

* 📱 **Zero-Dependency & PWA:** Compuesto por 1 único archivo sin librerías externas. Funciona 100% sin conexión.
* 🪄 **Contenedor INCY-MINI:** Algoritmo de compresión de enlaces (más de 5x) para superar los límites de longitud de mensajes en Telegram/WhatsApp.
* 🚀 **Deep-Link Directo:** Posibilidad de lanzar perfiles modificados directamente a la aplicación cliente con un solo toque.
* 🧠 **Editor Inteligente Móvil:** Sangría automática, localizador de errores JSON en tiempo real con desplazamiento automático, historial de cambios e historial de revisiones.

👉 **[Abrir INCY Config Tool](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)**

</details>

<details>
<summary><b>🎯 Ajustes Preestablecidos</b></summary>

<table width="100%">
<thead><tr><th align="left">Plataforma</th><th align="left">Configuración</th><th align="left">Enlace de Importación</th></tr></thead>
<tbody>
<tr>
  <td>👑 <b>Throne</b><br><i>(Cliente Desktop)</i></td>
  <td>Separación óptima de tráfico (servicios locales directos, tráfico bloqueado vía VPN) con bloqueador de anuncios.</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/Throne/Throne_INSTALL.DEEPLINK">Throne · Deep Link</a><br>
    <a href="./Throne/Throne.es.md">📄 Ver Descripción</a>
  </td>
</tr>
<tr>
  <td>📱 <b>Happ (Enrutamiento)</b></td>
  <td>Reglas optimizadas con bloqueo de publicidad integrado.</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=es">⚡ Instalación Rápida (1 Clic)</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/HAPP/DEFAULT.json">📄 Ver Código JSON</a>
  </td>
</tr>
<tr>
  <td>📱 <b>INCY (Enrutamiento)</b></td>
  <td>Reglas optimizadas con bloqueo de publicidad integrado.</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=es">⚡ Instalación Rápida (1 Clic)</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/INCY/DEFAULT.json">📄 Ver Código JSON</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(Enrutamiento VPS)</i></td>
  <td>Bloque limpio de reglas de enrutamiento (Direct / Proxy / Block) para despliegues en servidores VPS.</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/refs/heads/main/MIHOMO/routing.yaml">⚡ Copiar RAW (routing.yaml)</a><br>
    <a href="https://github.com/JINXPIL/flclash-converter/blob/main/MIHOMO/routing.yaml">📄 Ver Archivo</a>
  </td>
</tr>
<tr>
  <td>⚙️ <b>Mihomo / Clash Meta</b><br><i>(Configuración Completa)</i></td>
  <td>v79.0 Ultimate (Mitigación de DPI, TLS estricto).</td>
  <td><a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/ULTIMATE.yml">🔗 Importar Config YML</a></td>
</tr>
</tbody>
</table>

</details>

[↑ Volver arriba](#top)

<a name="formats"></a>

## 📂 Formatos de entrada

- **Enlaces a archivos** · GitHub, GitLab, Codeberg, Gitea, SourceHut, Bitbucket
- **Otras fuentes** · GitHub Gist, Pastebin, Rentry, Dropbox
- **Archivos y texto** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

| Protocolo | Inicio del enlace |
| --- | --- |
| VLESS / VMess | `vless://` · `vmess://` |
| Trojan | `trojan://` |
| Hysteria2 | `hysteria2://` · `hy2://` |
| Shadowsocks / ShadowsocksR | `ss://` · `ssr://` |

<a name="faq"></a>

## 💡 Preguntas

<details>
<summary><b>¿Por qué no se carga el enlace?</b></summary>

Cada archivo remoto tiene un límite de 12 MB y un tiempo de espera de 15 segundos. Si CORS bloquea la solicitud, descarga el archivo y ábrelo en la aplicación.

</details>

<details>
<summary><b>¿Por qué hay menos nodos que en el archivo?</b></summary>

Si coinciden el protocolo, el servidor y el puerto, el nodo se considera duplicado. La vista previa muestra las primeras 300 tarjetas sin recortar la lista.

</details>

<details>
<summary><b>¿Qué hago si un nodo no responde?</b></summary>

Algunos servidores ignoran las solicitudes del navegador. Prueba el nodo en tu aplicación antes de eliminarlo.

</details>

<details>
<summary><b>¿Qué archivo elijo para FlClash?</b></summary>

Elige YAML con TUN para móvil o PC y YAML sin TUN para el router. Revisa el archivo antes de importarlo.

</details>

<details>
<summary><b>¿Dónde están las suscripciones integradas?</b></summary>

En la versión 17.09 debes añadir las fuentes que necesites. Guarda sus URL antes de actualizar.

</details>

<details>
<summary><b>Datos y solicitudes de red</b></summary>

El navegador procesa los datos. La página carga dependencias externas y consulta versiones en GitHub. Las descargas y las pruebas de nodos contactan con los servidores correspondientes. La detección del país envía las direcciones de los nodos a GeoJS. No publiques enlaces privados, códigos QR ni registros.

</details>

[↑ Volver arriba](#top)

<a name="changes"></a>

## ✨ Novedades de v17.11

- El APK procesa YAML y genera códigos QR sin conexión. Para descargar suscripciones se necesita internet y HTTPS. Los archivos se abren y guardan con el selector de Android.
- Las versiones de prueba de INCY Tool para escritorio se generan con GitHub Actions. Es una aplicación independiente.

[Todas las versiones](https://github.com/JINXPIL/flclash-converter/releases)

### 📦 Archivos de la versión

Para abrir una página en el navegador, descarga su archivo HTML en **Assets**. El ZIP contiene las tres páginas, los perfiles, los seis README y las guías de Throne.

- `Network-Builder-17.19.5.html` · Network Builder
- `INCY_Tool.html` · INCY Config Tool
- `install.html` · INCY / Happ
- `Network-Builder-v17.19.5.zip` · HTML + JSON + YAML + README

Los perfiles JSON, los archivos DEEPLINK, las configuraciones de Mihomo y el código fuente de Tauri también se ofrecen por separado. Consulta las sumas de verificación en `SHA256SUMS.txt`. Solo se incluyen instaladores preparados para esa versión.

[Guía de publicación (RU)](./RELEASING.md)

<a name="clients"></a>

## 📱 Aplicaciones

<details>
<summary><b>💻 Desktop (Win/Mac/Linux)</b></summary>

* [Throne](https://github.com/throneproj/Throne) — 👑 Sucesor moderno de NekoRay con compatibilidad multiplataforma. **(Recomendado)**
* [Happ](https://www.happ.su/main) — Versión de escritorio.
* [v2RayTun](https://v2raytun.com/) — Cliente veloz basado en Xray Core.
* [v2rayN](https://github.com/2dust/v2rayN) — Cliente clásico para Windows.
* [FlClash](https://github.com/chen08209/FlClash) — Interfaz ligera.
* [Karing](https://github.com/KaringX/karing)
* [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)
* ~~[NekoRay](https://github.com/MatsuriDayo/nekoray)~~ *(Obsoleto)*
</details>

<details>
<summary><b>🤖 Android</b></summary>

* [v2RayTun](https://v2raytun.com/) — Cliente optimizado para Xray Core.
* [FlClash](https://github.com/chen08209/FlClash) — Interfaz multiplataforma.
* [Incy](https://incy.cc/) — Cliente con importación en un toque.
* [Happ](https://www.happ.su/main) — Utilidad para administración de servidores.
* [Exclave](https://github.com/ExclaveNetwork/Exclave) — Derivado moderno y activo de NekoBox.
* [Sing-box](https://github.com/SagerNet/sing-box) — Núcleo oficial y versátil.
* [Hiddify App](https://github.com/hiddify/hiddify-app) — Cliente universal.
* [v2rayNG](https://github.com/2dust/v2rayNG) — Cliente clásico.
* [Karing](https://github.com/KaringX/karing)
* [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)
* ~~[NekoBox For Android](https://github.com/MatsuriDayo/NekoBoxForAndroid)~~ *(Obsoleto)*
</details>

<details>
<summary><b>🍏 iOS</b></summary>

* [v2RayTun](https://v2raytun.com/) — Cliente para iOS con soporte Xray.
* [Incy](https://incy.cc/) — Disponible en App Store.
* [Happ](https://www.happ.su/main) — Utilidad de proxy.
* [Karing](https://apps.apple.com/us/app/karing/id6472431552)
* [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968)
* [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)
* [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475)
* [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)
</details>

[↑ Volver arriba](#top)

<a name="tools"></a>

## 🧰 Herramientas y referencias

<p align="center">
  🛠️ <b>Ecosistema de proyectos del autor:</b><br>
  🚀 <a href="https://github.com/JINXPIL/xui-bootstrap"><b>xui-bootstrap</b></a> — <i>Despliegue automatizado de 3x-ui + VLESS Reality + BBR + Anti-Fugas en VPS limpio en 1 minuto</i><br>
  🤖 <a href="https://github.com/JINXPIL/json-yaml-ai"><b>JSON-YAML-AI</b></a> — <i>Analizador y validador inteligente de configuraciones de redes proxy</i>
</p>

<details>
<summary><b>🚦 Lógica de Enrutamiento</b></summary>

<table width="100%">
<tbody>
<tr>
  <td>🔴 <b>BLOCK (Bloqueo)</b></td>
  <td>Publicidad, rastreadores y telemetría (ahorro de ancho de banda y batería).</td>
</tr>
<tr>
  <td>🟢 <b>DIRECT (Directo)</b></td>
  <td>Proveedores locales, banca electrónica y servicios gubernamentales (latencia mínima y sin alertas bancarias).</td>
</tr>
<tr>
  <td>🔵 <b>PROXY (Túnel VPN)</b></td>
  <td>YouTube, Instagram, ChatGPT, redes CDN internacionales y servicios con restricciones geográficas.</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🛡️ Configuración de DNS</b></summary>

<table width="100%">
<thead><tr><th align="center">Destino</th><th align="left">Servidor</th><th align="left">Función</th></tr></thead>
<tbody>
<tr>
  <td align="center">🏠 <b>DIRECT (Local)</b></td>
  <td><a href="https://dns.yandex.ru/">Yandex DNS</a> <code>77.88.8.8</code></td>
  <td>Resolución rápida de servicios locales, ping mínimo y funcionamiento sin VPN activa.</td>
</tr>
<tr>
  <td align="center">🌍 <b>PROXY (Internacional)</b></td>
  <td><a href="https://developers.cloudflare.com/1.1.1.1/">Cloudflare</a> / <a href="https://developers.google.com/speed/public-dns/">Google</a></td>
  <td>Resolución segura para tráfico tunelizado y protección contra suplantación DNS del ISP.</td>
</tr>
</tbody>
</table>

</details>

<details>
<summary><b>🤝 Bases de Enrutamiento Alternativas de la Comunidad</b></summary>

* [Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing) — Proyecto de *hydraponique* con actualizaciones continuas para **INCY, HAPP** y **Clash Meta**.

</details>

<details>
<summary><b>🖥️ Infraestructura de Servidor: xui-bootstrap</b></summary>

¿Configurando su propio servidor para nuestros perfiles y clientes? Automatice el despliegue de nodos:

* 🚀 **[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)** — Script de despliegue automatizado completo del panel **3x-ui** en VPS limpios (Ubuntu 22.04 / 24.04, Debian 11 / 12) en 60 segundos.
  * **Reality y Self-steal:** Validación automática del dominio señuelo para soporte TLS 1.3 + H2 y coincidencia de ASN.
  * **Red de alta velocidad:** Ajuste de `sysctl`, activación del algoritmo de control de congestión **BBR + fq** y sondeo de MTU.
  * **Seguridad:** Aislamiento del panel web (accesible solo mediante túnel SSH), cortafuegos UFW y Fail2ban contra ataques de fuerza bruta.
  * **Anti-Fugas (Anti-Leak):** Bloqueo a nivel de núcleo Xray de dominios y subredes rusas (`geoip:ru`) para prevenir filtraciones de tráfico.

</details>

<details>
<summary><b>🛡️ Herramientas de Evasión de DPI</b></summary>

* [Zapret](https://github.com/bol-van/zapret) — Herramienta de bajo nivel para evasión profunda de DPI en sistemas operativos.
* [Zapret2](https://github.com/bol-van/zapret2) — Rama experimental avanzada desarrollada por `bol-van`.
* [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) — Scripts ajustados para servicios populares.
* [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) — Solución local para Windows.
* [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) — Proxy sobre WebSockets para Telegram en entornos restringidos.

</details>

<details>
<summary><b>🌐 Evasión de Listas Blancas (Túneles TURN y WebRTC)</b></summary>

* [csqtt](https://github.com/amurcanov/csqtt) — Servidor y cliente Android para tunelización sobre TURN/RTP camuflado como tráfico de voz y video.
* [olcrtc](https://github.com/openlibrecommunity/olcrtc) — Túnel TCP-sobre-WebRTC que disfraza la conexión al VPS como una videoconferencia WebRTC.
* [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) — Enrutador de tráfico WireGuard / Hysteria a través de relés de videoconferencia autorizados.
* [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android) — Cliente nativo Android para tunelizar WireGuard a través de servidores TURN intermedios.

</details>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-544500?style=flat-square" alt="JavaScript"> <img src="https://img.shields.io/badge/JSON-263244?style=flat-square" alt="JSON"> <img src="https://img.shields.io/badge/YAML-CB171E?style=flat-square" alt="YAML">
</p>

### ⭐ Apoye el Proyecto

**Si Network Builder ULTRA, INCY Tool o nuestros perfiles le fueron de utilidad, ¡apóyenos con una estrella en GitHub!** :star2:

[![Star History Chart](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Volver arriba](#top)
