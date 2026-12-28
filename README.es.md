<a name="top"></a>

<p align="center">
  <a href="./README.en.md">🇺🇸 English</a> •
  <a href="./README.md">🇷🇺 Русский</a> •
  <a href="./README.zh.md">🇨🇳 简体中文</a> •
  <a href="./README.zh-TW.md">🇹🇼 繁體中文</a> •
  <a href="./README.fa.md">🇮🇷 فارسی</a> •
  <a href="./README.es.md"><b>🇪🇸 Español</b></a>
</p>

<h1 align="center">⚡ Network Builder &amp; INCY Tool</h1>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/"><img src="https://img.shields.io/badge/Abrir%20en%20el%20navegador-155EEF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Abrir en el navegador"></a>
  <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/badge/Descargar%20versi%C3%B3n-263244?style=for-the-badge&logo=github&logoColor=white" alt="Descargar versión"></a>
  <a href="https://jinxpil.github.io/flclash-converter/INCY_Tool.html"><img src="https://img.shields.io/badge/INCY%20Config%20Tool-7545C5?style=for-the-badge&logo=pwa&logoColor=white" alt="INCY Config Tool"></a>
  <a href="https://jinxpil.github.io/flclash-converter/install.html?lang=es"><img src="https://img.shields.io/badge/Instalar%20perfil-08795C?style=for-the-badge&logo=github&logoColor=white" alt="Instalar perfil"></a>
</p>

<p align="center">
  <a href="https://github.com/JINXPIL/flclash-converter/releases"><img src="https://img.shields.io/github/v/release/JINXPIL/flclash-converter?style=flat-square&label=Versi%C3%B3n" alt="Versión"></a> <a href="https://github.com/JINXPIL/flclash-converter/releases/latest"><img src="https://img.shields.io/github/downloads/JINXPIL/flclash-converter/total?style=flat-square&label=Descargas" alt="Descargas"></a> <a href="https://github.com/JINXPIL/flclash-converter/stargazers"><img src="https://img.shields.io/github/stars/JINXPIL/flclash-converter?style=flat-square&label=Estrellas" alt="Estrellas"></a>
</p>

<p align="center">
  <a href="https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=es">INCY</a> · <a href="https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=es">Happ</a> · <a href="https://github.com/JINXPIL/flclash-converter/releases">Todas las versiones</a> · <a href="https://github.com/JINXPIL/flclash-converter/issues/new">Informar de un error</a>
</p>

<p align="center">
  <a href="#profiles">Perfiles</a> · <a href="#start">Primeros pasos</a> · <a href="#editor">Editar un archivo</a> · <a href="#download">Qué archivo descargar</a><br>
  <a href="#formats">Formatos</a> · <a href="#clients">Aplicaciones</a> · <a href="#tools">Referencia y otros proyectos</a> · <a href="#faq">Preguntas</a> · <a href="#changes">Actualizaciones y datos</a> · <a href="#stars">⭐ Historial de estrellas</a>
</p>

**¿Buscas un perfil de JINXPIL listo para usar?** Abre la [página de perfiles](https://jinxpil.github.io/flclash-converter/install.html?lang=es). Si tienes archivos propios o quieres cambiar ajustes, elige un editor.

| Abrir en el navegador | Cuándo usarla |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | Combina enlaces o archivos, revisa los nodos y exporta YAML para FlClash o JSON para Xray. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | Abre un perfil de INCY o HAPP, edita el JSON y guarda un archivo o enlace. |

### En qué se diferencian las herramientas

Para un cambio de formato puntual basta un conversor. **Network Builder** permite combinar archivos, eliminar duplicados, comprobar la latencia y revisar el resultado antes de exportar.

Un editor de texto permite modificar JSON. **INCY Tool** también abre enlaces de perfiles y los vuelve a generar con los cambios. Ambas herramientas preparan archivos. La conexión la gestiona un cliente como FlClash, INCY o Happ.

Un nodo es una entrada de servidor. Una suscripción es una URL desde la que el cliente obtiene la lista de nodos. Un perfil define las reglas del cliente. El perfil por sí solo no da acceso al servidor.

<a name="profiles"></a>

## Qué aporta el preajuste de JINXPIL a INCY y Happ

**Un preajuste reúne las reglas del cliente.** La suscripción proporciona la lista de servidores. El preajuste define cómo trata la aplicación las solicitudes a distintas direcciones. Sirve para trasladar tus ajustes a otro móvil o usar las mismas reglas en INCY y Happ sin introducir cada dirección a mano.

| Qué cambia | Ejemplo del perfil actual |
| --- | --- |
| Red local | Direcciones como `localhost` y `home.arpa` usan una ruta directa, útil para acceder a un panel local. |
| Filtrado | Se bloquean algunos dominios publicitarios. Los anuncios que comparten dirección con el contenido pueden seguir apareciendo. |
| DNS | El perfil define qué servicios traducen los nombres de los sitios en direcciones IP. Pueden diferir de tu configuración DNS anterior. |

**El preajuste es opcional.** Si usas reglas propias o el DNS de tu empresa, guarda tu perfil actual y compara los ajustes. Si algo falla, restaura la copia. El preajuste no proporciona un servidor ni garantiza mayor velocidad.

**Revisar las reglas antes de importar** · [INCY JSON](./INCY/DEFAULT.json) · [Happ JSON](./HAPP/DEFAULT.json)

### ¿Para qué sirve la página de perfiles?

Un solo enlace permite consultar el nombre y la fecha del perfil, elegir la aplicación y pasar del ordenador al móvil. Si el autor actualiza el perfil en la misma dirección, vuelve a abrirla sin buscar otro adjunto en el chat. Comprueba la fecha antes de importar.

Elige el idioma en la parte superior de la página de instalación de INCY y Happ. El código QR y el botón Compartir mantienen el idioma y la aplicación elegidos.

| Plataforma | Acción |
| --- | --- |
| INCY / Happ | [INCY](https://jinxpil.github.io/flclash-converter/install.html?app=incy&lang=es) · [Happ](https://jinxpil.github.io/flclash-converter/install.html?app=happ&lang=es) |
| Throne | [Throne · Perfiles y guías](./Throne/Throne.es.md) |
| Mihomo / Clash Meta | [ULTIMATE.yml](./MIHOMO/ULTIMATE.yml) · [routing.yaml](./MIHOMO/routing.yaml) |
| Editor de perfiles | [Editar un perfil de INCY o Happ](https://jinxpil.github.io/flclash-converter/INCY_Tool.html) |

**Compartir** · Compartir un enlace a esta página

**Copiar** · Copiar el enlace del perfil para importarlo manualmente

**QR** · Escanea el código con la cámara del móvil. Se abrirá esta página y luego la aplicación. El código contiene la URL de la página, así que no uses el lector de INCY ni de Happ.

**Windows** · Si Windows no puede abrir un enlace largo, el botón verde copia el perfil. Pégalo en la aplicación.

Si falla la descarga, se usa la última copia guardada en el dispositivo.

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

[↑ Volver arriba](#top)

<details>
<summary><b>Detalles de instalación</b></summary>

<p align="center">
  <img src="media/install-page.png" alt="Página de instalación del perfil" width="280">
</p>

* 🔀 **Selector INCY / Happ:** Su elección se recuerda. La aplicación puede indicarse directamente en el enlace — `install.html?app=incy` o `install.html?app=happ`.
* 📱 **Código QR para el móvil:** En el ordenador el código se muestra de inmediato: apunte la cámara del teléfono, se abrirá la página y después la aplicación. Al tocar el código se muestra a pantalla completa. *(El enlace de configuración pesa decenas de kilobytes y no cabe en un QR, por eso el código contiene la dirección de la página.)*
* 🚀 **Apertura automática en el móvil:** Si la aplicación viene indicada en el enlace, la página la abre sola tras cargar el perfil. Si no se abre, aparece un aviso con un enlace para instalar el cliente.
* 💾 **Funciona sin GitHub:** La última versión descargada se guarda en el dispositivo y se usa si GitHub no está disponible.
* 🏷️ **Sepa lo que instala:** El nombre del perfil y la fecha de actualización se leen directamente del enlace de configuración.
* 💻 **En PC con Windows, por el portapapeles:** El enlace completo del perfil es más largo de lo que Windows puede pasar a una aplicación, así que el botón copia el perfil y la página indica dónde pegarlo en la aplicación. En el móvil sigue siendo un solo toque. El enlace completo también está disponible con «Copiar» y en un campo para importarlo manualmente.

</details>

<details>
<summary><b>🔮 INCY Config Tool (Ultimate PWA)</b></summary>

En INCY Tool abre un JSON o enlace de perfil, revisa las reglas, elige INCY o Happ y copia el enlace. Para mensajería usa INCY-MINI y descomprímelo en INCY Tool.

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
    <a href="https://raw.githubusercontent.com/JINXPIL/flclash-converter/main/MIHOMO/routing.yaml">⚡ Copiar RAW (routing.yaml)</a><br>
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

<a name="start"></a>

## 🚀 Primeros pasos

### Network Builder

<a href="./media/builder-pc-es.png"><img src="./media/builder-pc-es.png" alt="Network Builder · Ordenador" width="100%"></a>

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

### INCY Tool

<a href="./media/incy-pc-es.png"><img src="./media/incy-pc-es.png" alt="INCY Tool · Ordenador" width="100%"></a>

Pega un enlace, Base64 o JSON en el campo de origen y ejecuta la detección. Revisa el nombre, edita y guarda. Elige INCY o HAPP al exportar. Copia el enlace completo para el cliente. El enlace corto MINI se abre en INCY Tool. Descarga el JSON como copia de seguridad.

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

<a name="editor"></a>

## Editar un archivo

1. En cualquiera de las aplicaciones, elige **Pestañas** → **Abrir** y selecciona un archivo JSON, YAML o de texto. Si el texto ya está en el editor principal, pulsa **Desde el editor** para trabajar con una copia.
2. Haz los cambios y pulsa **Validar**. En el móvil encontrarás más opciones en **☰**.
3. **Guardar como** descarga un archivo aparte. Al confirmar **Aplicar**, el contenido de la pestaña activa sustituye al texto del editor principal.

`Ctrl+F` Buscar y reemplazar · `Ctrl+G` Ir a la línea · `Ctrl+Enter` Validar

Para comparar cambios o recuperar una copia anterior, abre Versiones junto a Pestañas.

**Ajustes del editor** · Usa **Aa** para cambiar el tamaño del texto y **⚙** para configurar la barra de herramientas y las copias de seguridad. En el menú de temas puedes elegir AMOLED o Frutiger Aero.

### ☰ · 17.20.0

Abre **Comparar** en **☰**. El texto principal queda a la izquierda y el resultado editable a la derecha. En el móvil alterna con un botón. Pulsa **Volver**, revisa las cifras y la sintaxis y pulsa **Aplicar**. Cancelar conserva el texto principal.

**Revertir** recupera el último punto de control. En **Copias de seguridad**, usa ★ para fijar una copia o guárdala en un archivo. Sin copias locales, la recuperación dura hasta cerrar la página. Formatear YAML elimina comentarios.

Usa **☰ → Estado de la aplicación → Copiar diagnóstico** para compartir un informe sin nombres de archivo ni contenido.

Elige **AMOLED** y activa la protección. La página se atenúa a los 90 segundos de inactividad y se vuelve negra a los 3 minutos. Toca para volver. El brillo del dispositivo no cambia.

<details>
<summary><b>Ejemplo sin datos personales</b></summary>

Abre Pestañas, crea un documento JSON y pega el ejemplo. Sustituye Demo por otro nombre, valida y guarda una copia. El documento principal se conserva.

```json
{
  "Name": "Demo"
}
```

</details>

### Zoom y controles del móvil

Pulsa el porcentaje o **Aa**. **Sitio de escritorio** ajusta la página ancha a la pantalla. Ajusta la escala y la letra por separado o pulsa **Ajustar al ancho**.

En Android, usa Compartir para enviar texto o un archivo. Pulsa × en la pestaña para cerrarla o ↶ junto a las pestañas para recuperar la última cerrada. Por defecto, los documentos abiertos se guardan localmente sin cifrar.

En el móvil, **Aa** permite ajustar el tamaño, el ajuste de línea y la numeración. **⛶** oculta las barras y **☰** muestra los comandos y documentos incluso con el teclado abierto.

<p align="center">
<a href="./media/builder-phone-es.png"><img src="./media/builder-phone-es.png" alt="Network Builder · Móvil · AMOLED" width="38%"></a>
<a href="./media/incy-phone-es.png"><img src="./media/incy-phone-es.png" alt="INCY Tool · Móvil · Frutiger Aero" width="38%"></a>
</p>

[↑ Volver arriba](#top)

<a name="download"></a>

## Qué archivo descargar

En [Assets](https://github.com/JINXPIL/flclash-converter/releases/latest), busca la aplicación y tu plataforma. Por ejemplo, el archivo portátil de INCY Tool para Windows x64 empieza por `INCY-Tool-` y termina en `-Windows-x64.exe`.

| Sistema | Archivo |
| --- | --- |
| Android 8+ | `.apk` · Un APK por aplicación |
| Windows · x64, ARM64, x86 | `.msi` (instalador) · `.exe` (portátil) |
| Linux · x64, ARM64 | `.deb` · `.AppImage` (solo x64) |
| macOS · Intel | `-macOS-x64.dmg` |
| macOS · Apple Silicon | `-macOS-arm64.dmg` |

**Navegador / PWA** · Conéctate a internet la primera vez. Si el navegador lo permite, elige Instalar aplicación o Añadir a la pantalla de inicio.

**[Docker](./docker/README.md) · AMD64 / ARM64**

Desde la carpeta del proyecto, ejecuta `docker compose up -d --build --wait` → [localhost:8080](http://localhost:8080/)

<details>
<summary><b>Instalación y actualizaciones</b></summary>

### 📱 Android 8 o posterior

En **Modo PC**, elige un panel a la izquierda. En pantallas anchas se abre junto al editor. Pulsa **Código** para ocultarlo. En Builder, **Ajustar líneas** solo cambia la visualización del texto. Puedes ampliar el editor a pantalla completa. Guarda los cambios, pulsa **Actualizar** y confirma en Android. Si tienes una versión anterior a 17.15, instala primero el nuevo APK manualmente sobre la versión anterior.

Desde 17.17, **Actualizar** en el ordenador consulta GitHub Releases. Guarda los cambios antes de confirmar. La aplicación comprueba el SHA-256 de GitHub y abre el MSI, DMG o DEB. Termina la instalación en el sistema. Para AppImage se abre la carpeta con el nuevo archivo.

Desde 17.18.0, la versión portátil de Windows sustituye el EXE verificado en su ubicación tras confirmar y se reinicia. Desde 17.17.x descarga el EXE manualmente una vez. El nombre se conserva, así que consulta la versión en la aplicación.

</details>

<details>
<summary><b>Archivos de la versión</b></summary>

Para abrir una página en el navegador, descarga su archivo HTML en **Assets**. El ZIP contiene las tres páginas, los perfiles, los seis README y las guías de Throne.

- `Network-Builder-X.Y.Z.html` · Network Builder
- `INCY_Tool.html` · INCY Tool
- `install.html` · INCY / Happ
- `Network-Builder-vX.Y.Z.zip` · HTML + JSON + YAML + README

Los perfiles JSON, los archivos DEEPLINK, las configuraciones de Mihomo y el código fuente de Tauri también se ofrecen por separado. Consulta las sumas de verificación en `SHA256SUMS.txt`. Solo se incluyen instaladores preparados para esa versión.

[Guía de publicación (RU)](./RELEASING.md)

</details>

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

## 🧰 Referencia y otros proyectos

[JSON-YAML-AI](https://github.com/JINXPIL/json-yaml-ai)

<details>
<summary><b>🚦 Lógica de Enrutamiento</b></summary>

| 🔴 BLOCK | 🟢 DIRECT | 🔵 PROXY |
| --- | --- | --- |
| BlockSites | DirectSites | ProxySites |

[INCY](./INCY/DEFAULT.json) · [Happ](./HAPP/DEFAULT.json) · [Mihomo](./MIHOMO/routing.yaml)

</details>

<details>
<summary><b>🛡️ Configuración de DNS</b></summary>

Consulta DomesticDNS para conexiones directas y RemoteDNS para remotas. En YAML revisa la sección dns. Depende del perfil y del cliente.

[Yandex DNS](https://dns.yandex.ru/) · [Cloudflare](https://developers.cloudflare.com/1.1.1.1/) · [Google](https://developers.google.com/speed/public-dns/)

</details>

<details>
<summary><b>🤝 Bases de Enrutamiento Alternativas de la Comunidad</b></summary>

[Roscomvpn-routing](https://github.com/hydraponique/roscomvpn-routing)

</details>

<details>
<summary><b>🖥️ Infraestructura de Servidor: xui-bootstrap</b></summary>

[xui-bootstrap](https://github.com/JINXPIL/xui-bootstrap)

</details>

<details>
<summary><b>🛡️ Herramientas de Evasión de DPI</b></summary>

[Zapret](https://github.com/bol-van/zapret) · [Zapret2](https://github.com/bol-van/zapret2) · [Zapret-discord-youtube](https://github.com/Flowseal/zapret-discord-youtube) · [ByeByeDPI](https://github.com/romanvht/ByeByeDPI) · [tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy)

</details>

<details>
<summary><b>🌐 Evasión de Listas Blancas (Túneles TURN y WebRTC)</b></summary>

[csqtt](https://github.com/amurcanov/csqtt) · [olcrtc](https://github.com/openlibrecommunity/olcrtc) · [vk-turn-proxy](https://github.com/cacggghp/vk-turn-proxy) · [proxy-turn-vk-android](https://github.com/amurcanov/proxy-turn-vk-android)

</details>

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

Añade tus fuentes manualmente. Guarda sus URL antes de actualizar.

</details>

<a name="changes"></a>

## Actualizaciones y datos

**Antes de actualizar**, exporta los documentos importantes. Instala la nueva versión sobre la anterior. Desinstalar la aplicación o borrar los datos del sitio puede eliminar los borradores y el historial locales.

**¿Aún no se ha publicado el paquete?** Los archivos aparecen a medida que se compilan. Comprueba el sistema, la arquitectura y la extensión en la [versión publicada](https://github.com/JINXPIL/flclash-converter/releases/latest). Si falta tu archivo, consulta el [estado de compilación](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) y vuelve a intentarlo más tarde.

**Privacidad.** El navegador procesa el texto localmente. Las actualizaciones consultan GitHub. Las descargas y pruebas de nodos contactan con los servidores correspondientes. Al identificar el país se envía la dirección del nodo a GeoJS. Oculta claves, enlaces privados y códigos QR en los informes de errores.

[JINXPIL](https://github.com/JINXPIL) · [Historial de versiones](https://github.com/JINXPIL/flclash-converter/releases) · [Guía de publicación](./RELEASING.md)

<p align="center">
<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-544500?style=flat-square" alt="JavaScript"> <img src="https://img.shields.io/badge/JSON-263244?style=flat-square" alt="JSON"> <img src="https://img.shields.io/badge/YAML-CB171E?style=flat-square" alt="YAML">
</p>

<a name="stars"></a>

## ⭐ Historial de estrellas

[![Historial de estrellas](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Volver arriba](#top)
