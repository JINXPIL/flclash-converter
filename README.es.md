[Русский](./README.md) · [English](./README.en.md) · **Español** · [简体中文](./README.zh.md) · [繁體中文](./README.zh-TW.md) · [فارسی](./README.fa.md)

# Network Builder & INCY Tool

**[Descargar aplicaciones](https://github.com/JINXPIL/flclash-converter/releases/latest)** · [Perfiles](https://jinxpil.github.io/flclash-converter/install.html?lang=es) · [Informar de un error](https://github.com/JINXPIL/flclash-converter/issues/new)

| Abrir en el navegador | Cuándo usarla |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | Combina enlaces o archivos, revisa los nodos y exporta YAML para FlClash o JSON para Xray. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | Abre un perfil de INCY o HAPP, edita el JSON y guarda un archivo o enlace. |

**Network Builder · Formatos de entrada** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

## Editar un archivo

1. En cualquiera de las aplicaciones, elige **Pestañas** → **Abrir** y selecciona un archivo JSON, YAML o de texto. Si el texto ya está en el editor principal, pulsa **Desde el editor** para trabajar con una copia.
2. Haz los cambios y pulsa **Validar**. En el móvil encontrarás más opciones en **☰**.
3. **Guardar como** descarga un archivo aparte. Al confirmar **Aplicar**, el contenido de la pestaña activa sustituye al texto del editor principal.

`Ctrl+F` Buscar y reemplazar · `Ctrl+G` Ir a la línea · `Ctrl+Enter` Validar

Para comparar cambios o recuperar una copia anterior, abre Versiones junto a Pestañas.

**Ajustes del editor** · Usa **Aa** para cambiar el tamaño del texto y **⚙** para configurar la barra de herramientas y las copias de seguridad. En el menú de temas puedes elegir AMOLED o Frutiger Aero.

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

## Actualizaciones y datos

**Antes de actualizar**, exporta los documentos importantes. Instala la nueva versión sobre la anterior. Desinstalar la aplicación o borrar los datos del sitio puede eliminar los borradores y el historial locales.

**¿Aún no se ha publicado el paquete?** Los archivos aparecen a medida que se compilan. Comprueba el sistema, la arquitectura y la extensión en la [versión publicada](https://github.com/JINXPIL/flclash-converter/releases/latest). Si falta tu archivo, consulta el [estado de compilación](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) y vuelve a intentarlo más tarde.

**Privacidad.** El navegador procesa el texto localmente. Las actualizaciones consultan GitHub. Las descargas y pruebas de nodos contactan con los servidores correspondientes. Al identificar el país se envía la dirección del nodo a GeoJS. Oculta claves, enlaces privados y códigos QR en los informes de errores.

---

[JINXPIL](https://github.com/JINXPIL) · [Historial de versiones](https://github.com/JINXPIL/flclash-converter/releases) · [Guía de publicación](./RELEASING.md)
