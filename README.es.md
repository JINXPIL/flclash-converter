<a name="top"></a>

[Русский](./README.md) · [English](./README.en.md) · **Español** · [简体中文](./README.zh.md) · [繁體中文](./README.zh-TW.md) · [فارسی](./README.fa.md)

# Network Builder & INCY Tool

**¿Buscas un perfil de JINXPIL listo para usar?** Abre la [página de perfiles](https://jinxpil.github.io/flclash-converter/install.html?lang=es). Si tienes archivos propios o quieres cambiar ajustes, elige un editor.

**[Descargar aplicaciones](https://github.com/JINXPIL/flclash-converter/releases/latest)** · [Perfiles](#profiles) · [Informar de un error](https://github.com/JINXPIL/flclash-converter/issues/new)

| Abrir en el navegador | Cuándo usarla |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | Combina enlaces o archivos, revisa los nodos y exporta YAML para FlClash o JSON para Xray. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | Abre un perfil de INCY o HAPP, edita el JSON y guarda un archivo o enlace. |

[Primeros pasos](#start) · [Editar un archivo](#editor) · [Qué archivo descargar](#download) · [Formatos de entrada](#formats) · [Preguntas](#faq)

### En qué se diferencian las herramientas

Para un cambio de formato puntual basta un conversor. **Network Builder** permite combinar archivos, eliminar duplicados, comprobar la latencia y revisar el resultado antes de exportar.

Un editor de texto permite modificar JSON. **INCY Tool** también abre enlaces de perfiles y los vuelve a generar con los cambios. Ambas herramientas preparan archivos. La conexión la gestiona un cliente como FlClash, INCY o Happ.

Un nodo es una entrada de servidor. Una suscripción es una URL desde la que el cliente obtiene la lista de nodos. Un perfil define las reglas del cliente. El perfil por sí solo no da acceso al servidor.

<a name="profiles"></a>

## ¿Para qué sirve la página de perfiles?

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

<a name="editor"></a>

## Editar un archivo

1. En cualquiera de las aplicaciones, elige **Pestañas** → **Abrir** y selecciona un archivo JSON, YAML o de texto. Si el texto ya está en el editor principal, pulsa **Desde el editor** para trabajar con una copia.
2. Haz los cambios y pulsa **Validar**. En el móvil encontrarás más opciones en **☰**.
3. **Guardar como** descarga un archivo aparte. Al confirmar **Aplicar**, el contenido de la pestaña activa sustituye al texto del editor principal.

`Ctrl+F` Buscar y reemplazar · `Ctrl+G` Ir a la línea · `Ctrl+Enter` Validar

Para comparar cambios o recuperar una copia anterior, abre Versiones junto a Pestañas.

**Ajustes del editor** · Usa **Aa** para cambiar el tamaño del texto y **⚙** para configurar la barra de herramientas y las copias de seguridad. En el menú de temas puedes elegir AMOLED o Frutiger Aero.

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

<p align="center">
<a href="./media/builder-phone-es.png"><img src="./media/builder-phone-es.png" alt="Network Builder · Móvil · AMOLED" width="38%"></a>
<a href="./media/incy-phone-es.png"><img src="./media/incy-phone-es.png" alt="INCY Tool · Móvil · Frutiger Aero" width="38%"></a>
</p>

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

<details>
<summary><b>Aplicaciones</b></summary>

**💻 Desktop (Win/Mac/Linux)** · [Throne](https://github.com/throneproj/Throne) · [Happ](https://www.happ.su/main) · [v2RayTun](https://v2raytun.com/) · [v2rayN](https://github.com/2dust/v2rayN) · [FlClash](https://github.com/chen08209/FlClash) · [Karing](https://github.com/KaringX/karing) · [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)

**🤖 Android** · [v2RayTun](https://v2raytun.com/) · [FlClash](https://github.com/chen08209/FlClash) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Exclave](https://github.com/ExclaveNetwork/Exclave) · [Sing-box](https://github.com/SagerNet/sing-box) · [Hiddify App](https://github.com/hiddify/hiddify-app) · [v2rayNG](https://github.com/2dust/v2rayNG) · [Karing](https://github.com/KaringX/karing) · [Clash Meta for Android](https://github.com/MetaCubeX/ClashMetaForAndroid)

**🍏 iOS** · [v2RayTun](https://v2raytun.com/) · [Incy](https://incy.cc/) · [Happ](https://www.happ.su/main) · [Karing](https://apps.apple.com/us/app/karing/id6472431552) · [Clash.MI](https://apps.apple.com/us/app/clash-mi/id6744321968) · [Stash](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) · [Clash Lite](https://apps.apple.com/us/app/clash-lite/id6761357475) · [V2Lite VPN](https://apps.apple.com/us/app/v2lite-vpn-super-vpn-proxy/id6444585377)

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

## Actualizaciones y datos

**Antes de actualizar**, exporta los documentos importantes. Instala la nueva versión sobre la anterior. Desinstalar la aplicación o borrar los datos del sitio puede eliminar los borradores y el historial locales.

**¿Aún no se ha publicado el paquete?** Los archivos aparecen a medida que se compilan. Comprueba el sistema, la arquitectura y la extensión en la [versión publicada](https://github.com/JINXPIL/flclash-converter/releases/latest). Si falta tu archivo, consulta el [estado de compilación](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) y vuelve a intentarlo más tarde.

**Privacidad.** El navegador procesa el texto localmente. Las actualizaciones consultan GitHub. Las descargas y pruebas de nodos contactan con los servidores correspondientes. Al identificar el país se envía la dirección del nodo a GeoJS. Oculta claves, enlaces privados y códigos QR en los informes de errores.

[JINXPIL](https://github.com/JINXPIL) · [Historial de versiones](https://github.com/JINXPIL/flclash-converter/releases) · [Guía de publicación](./RELEASING.md)

## ⭐ Historial de estrellas

[![Historial de estrellas](https://api.star-history.com/svg?repos=JINXPIL/flclash-converter&type=Date)](https://star-history.com/#JINXPIL/flclash-converter&Date)

[↑ Volver arriba](#top)
