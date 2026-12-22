<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md"><b>🇪🇸 Español</b></a>
</p>

# Network Builder v17.09 ULTRA

Network Builder crea configuraciones para FlClash y otros clientes a partir de enlaces, archivos y suscripciones. Puedes revisar y editar el resultado en el navegador.

**[Abrir en el navegador](https://jinxpil.github.io/flclash-converter/)** · **[Descargar versión](https://github.com/JINXPIL/flclash-converter/releases/latest)**

## Primeros pasos

1. Arrastra un archivo al campo de entrada o pega un enlace por línea. Para un enlace a la raíz del repositorio, indica la rama y la ruta del archivo.
2. Elige «Descargar y extraer nodos» para obtener nodos individuales. Para conservar la URL de suscripción en el YAML, selecciona «Añadir la suscripción a la configuración» y usa una plantilla integrada de FlClash.
3. Pulsa el botón debajo del campo de entrada. Consulta el informe, elige el formato de exportación y revisa el resultado antes de descargarlo.

## Novedades de v17.09

- Se procesan hasta cuatro fuentes a la vez. Si una falla, las demás continúan. «Detener» cancela las descargas activas.
- Las plantillas integradas ya no incluyen suscripciones de terceros. Revisa tus fuentes antes de actualizar y añade las suscripciones que quieras conservar.
- Se han revisado los avisos y las indicaciones en los seis idiomas de la interfaz. El persa se muestra de derecha a izquierda.

## Formatos de entrada

- **Enlaces a archivos** · GitHub, GitLab, Codeberg, Gitea, SourceHut, Bitbucket
- **Otras fuentes** · GitHub Gist, Pastebin, Rentry, Dropbox
- **Enlaces de nodos** · VLESS, VMess, Trojan, Hysteria2 (hy2), Shadowsocks, ShadowsocksR
- **Archivos y texto** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

Cada archivo remoto tiene un límite de 12 MB y un tiempo de espera de 15 segundos. Si CORS bloquea la solicitud, descarga el archivo y ábrelo en la aplicación.

> [!IMPORTANT]
> El navegador procesa los datos. La página carga dependencias externas y consulta versiones en GitHub. Las descargas y las pruebas de nodos contactan con los servidores correspondientes. La detección del país envía las direcciones de los nodos a GeoJS. No publiques enlaces privados, códigos QR ni registros.

---

<p align="center">
  🛠️ <b>Ecosistema de proyectos del autor:</b><br>
  🚀 <a href="https://github.com/JINXPIL/xui-bootstrap"><b>xui-bootstrap</b></a> — <i>Despliegue automatizado de 3x-ui + VLESS Reality + BBR + Anti-Fugas en VPS limpio en 1 minuto</i><br>
  🤖 <a href="https://github.com/JINXPIL/json-yaml-ai"><b>JSON-YAML-AI</b></a> — <i>Analizador y validador inteligente de configuraciones de redes proxy</i>
</p>

---

### ⚡ Novedad: instalación del perfil en 1 clic (INCY / Happ)

Una sola página para **INCY** y **Happ** que reemplaza a los antiguos `incy.html` y `happ.html`: elija la aplicación y el perfil de enrutamiento se añade con un toque. *(La interfaz de la página está en ruso.)*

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

| Aplicación | Enlace de instalación |
| :--- | :--- |
| 📱 **INCY** | [jinxpil.github.io/flclash-converter/install.html?app=incy](https://jinxpil.github.io/flclash-converter/install.html?app=incy) |
| 📱 **Happ** | [jinxpil.github.io/flclash-converter/install.html?app=happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ) |

👉 **[Abrir la página de instalación](https://jinxpil.github.io/flclash-converter/install.html)**

---

### 🔮 INCY Config Tool (Ultimate PWA)

Además del conversor global, el proyecto incluye un **entorno de desarrollo (IDE) autónomo para dispositivos móviles**, diseñado para la edición quirúrgica de perfiles de enrutamiento `incy://` y `happ://` sobre la marcha.

* 📱 **Zero-Dependency & PWA:** Compuesto por 1 único archivo sin librerías externas. Funciona 100% sin conexión.
* 🪄 **Contenedor INCY-MINI:** Algoritmo de compresión de enlaces (más de 5x) para superar los límites de longitud de mensajes en Telegram/WhatsApp.
* 🚀 **Deep-Link Directo:** Posibilidad de lanzar perfiles modificados directamente a la aplicación cliente con un solo toque.
* 🧠 **Editor Inteligente Móvil:** Sangría automática, localizador de errores JSON en tiempo real con desplazamiento automático, historial de cambios e historial de revisiones.

👉 **[Abrir INCY Config Tool](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)**

---

### 📸 Interfaz (Diseño ULTRA)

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

### 🎯 Ajustes Preestablecidos

<table width="100%">
<thead><tr><th align="left">Plataforma</th><th align="left">Configuración</th><th align="left">Enlace de Importación</th></tr></thead>
<tbody>
<tr>
  <td>👑 <b>Throne</b><br><i>(Cliente Desktop)</i></td>
  <td>Separación óptima de tráfico (servicios locales directos, tráfico bloqueado vía VPN) con bloqueador de anuncios.</td>
  <td>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/Throne/Throne_INSTALL.DEEPLINK">⚡ Copiar Deeplink</a><br>
    <a href="https://github.com/JINXPIL/flclash-converter/blob/main/Throne/Throne.md">📄 Ver Descripción</a>
  </td>
</tr>
<tr>
  <td>📱 <b>Happ (Enrutamiento)</b></td>
  <td>Reglas optimizadas con bloqueo de publicidad integrado.</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ">⚡ Instalación Rápida (1 Clic)</a><br>
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/HAPP/DEFAULT.json">📄 Ver Código JSON</a>
  </td>
</tr>
<tr>
  <td>📱 <b>INCY (Enrutamiento)</b></td>
  <td>Reglas optimizadas con bloqueo de publicidad integrado.</td>
  <td>
    <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy">⚡ Instalación Rápida (1 Clic)</a><br>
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

---

### 🖥️ Infraestructura de Servidor: xui-bootstrap

¿Configurando su propio servidor para nuestros perfiles y clientes? Automatice el despliegue de nodos:

* 🚀 **[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)** — Script de despliegue automatizado completo del panel **3x-ui** en VPS limpios (Ubuntu 22.04 / 24.04, Debian 11 / 12) en 60 segundos.
  * **Reality y Self-steal:** Validación automática del dominio señuelo para soporte TLS 1.3 + H2 y coincidencia de ASN.
  * **Red de alta velocidad:** Ajuste de `sysctl`, activación del algoritmo de control de congestión **BBR + fq** y sondeo de MTU.
  * **Seguridad:** Aislamiento del panel web (accesible solo mediante túnel SSH), cortafuegos UFW y Fail2ban contra ataques de fuerza bruta.
  * **Anti-Fugas (Anti-Leak):** Bloqueo a nivel de núcleo Xray de dominios y subredes rusas (`geoip:ru`) para prevenir filtraciones de tráfico.

---

### 🤝 Bases de Enrutamiento Alternativas de la Comunidad

* [Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing) — Proyecto de *hydraponique* con actualizaciones continuas para **INCY, HAPP** y **Clash Meta**.

---

### 🚦 Lógica de Enrutamiento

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

---

### 🛡️ Configuración de DNS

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

---
> [!NOTE]
> Clientes obsoletos como **NekoBox** y **NekoRay** ya no reciben mantenimiento activo. Se recomienda migrar a soluciones actualizadas como **Throne**.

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

---

### 🛡️ Herramientas de Evasión de DPI

* [Zapret](https://github.com/bol-van/zapret) — Herramienta de bajo nivel para evasión profunda de DPI en sistemas operativos.
* [Zapret2](https://github.com/bol-van/zapret2) — Rama experimental avanzada desarrollada por `bol-van`.
* [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) — Scripts ajustados para servicios populares.
* [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) — Solución local para Windows.
* [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) — Proxy sobre WebSockets para Telegram en entornos restringidos.

---

### 🌐 Evasión de Listas Blancas (Túneles TURN y WebRTC)

* [csqtt](https://github.com/amurcanov/csqtt) — Servidor y cliente Android para tunelización sobre TURN/RTP camuflado como tráfico de voz y video.
* [olcrtc](https://github.com/openlibrecommunity/olcrtc) — Túnel TCP-sobre-WebRTC que disfraza la conexión al VPS como una videoconferencia WebRTC.
* [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) — Enrutador de tráfico WireGuard / Hysteria a través de relés de videoconferencia autorizados.
* [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android) — Cliente nativo Android para tunelizar WireGuard a través de servidores TURN intermedios.

---

### ⭐ Apoye el Proyecto

**Si Network Builder ULTRA, INCY Tool o nuestros perfiles le fueron de utilidad, ¡apóyenos con una estrella en GitHub!** :star2:

[![Star History Chart](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)
