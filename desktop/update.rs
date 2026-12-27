//! Only the native process selects the release, file and expected digest.
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::io::Write;
use tauri::{AppHandle, Manager};
use tauri_plugin_dialog::{DialogExt, MessageDialogButtons};
use tauri_plugin_opener::OpenerExt;

const REPO: &str = "JINXPIL/flclash-converter";
const MAX: u64 = 256 * 1024 * 1024;

fn version(tag: &str) -> Option<semver::Version> {
    let v = tag.strip_prefix('v')?;
    if !v.bytes().all(|c| c.is_ascii_digit() || c == b'.') {
        return None;
    }
    if v.split('.').count() == 2 {
        format!("{v}.0").parse().ok()
    } else {
        v.parse().ok()
    }
}

fn package(id: &str, tag: &str, platform: &str, arch: &str, portable: bool) -> Option<String> {
    let app = match id {
        "com.jinxpil.networkbuilder" => "Network-Builder",
        "io.github.jinxpil.incytool" => "INCY-Tool",
        _ => return None,
    };
    let (os, ext) = match platform {
        "windows" if portable => ("Windows", "exe"),
        "windows" => ("Windows", "msi"),
        "macos" => ("macOS", "dmg"),
        "linux" if portable => ("Linux", "AppImage"),
        "linux" => ("Linux", "deb"),
        _ => return None,
    };
    let cpu = match arch {
        "x86" if platform == "windows" => "x86",
        "x86_64" => "x64",
        "aarch64" => "arm64",
        _ => return None,
    };
    Some(format!("{app}-{}-{os}-{cpu}.{ext}", tag.strip_prefix('v')?))
}

// A release can be visible before its desktop packages have finished building.
fn select<'a>(
    releases: &'a [Value],
    current: &semver::Version,
    id: &str,
    os: &str,
    arch: &str,
    portable: bool,
) -> Result<(&'a str, String, &'a Value), &'static str> {
    let mut status = "current";
    let mut candidates = Vec::new();
    for release in releases {
        if release["draft"] == true || release["prerelease"] == true {
            continue;
        }
        let Some(tag) = release["tag_name"].as_str() else {
            continue;
        };
        let Some(v) = version(tag) else { continue };
        if v <= *current {
            continue;
        }
        status = "pending";
        let Some(name) = package(id, tag, os, arch, portable) else {
            continue;
        };
        if let Some(asset) = release["assets"].as_array().and_then(|assets| {
            assets
                .iter()
                .find(|a| a["name"] == name && a["state"] == "uploaded")
        }) {
            candidates.push((v, tag, name, asset));
        }
    }
    candidates
        .into_iter()
        .max_by(|a, b| a.0.cmp(&b.0))
        .map(|(_, tag, name, asset)| (tag, name, asset))
        .ok_or(status)
}

#[derive(Default)]
pub struct PendingInstaller(std::sync::Mutex<Option<(std::path::PathBuf, String)>>);

// Only a verified native download can be launched. JS never supplies a path.
#[tauri::command]
pub async fn launch_update(app: AppHandle) -> Result<String, String> {
    let (path, expected) = app
        .state::<PendingInstaller>()
        .0
        .lock()
        .map_err(|_| "lock")?
        .take()
        .ok_or("missing")?;
    let mut file = std::fs::File::open(&path).map_err(|_| "file")?;
    let mut hash = Sha256::new();
    std::io::copy(&mut file, &mut hash).map_err(|_| "read")?;
    if format!("{:x}", hash.finalize()) != expected {
        return Err("verification".into());
    }
    #[cfg(windows)]
    if path.extension().and_then(|ext| ext.to_str()) == Some("exe") {
        let target = std::env::current_exe().map_err(|_| "path")?;
        if !crate::portable::is_portable(&target) {
            return Err("location".into());
        }
        crate::portable::restart(&target, &mut file, &expected).map_err(|e| e.to_string())?;
        drop(file);
        let _ = std::fs::remove_file(&path);
        if let Some(dir) = path.parent() {
            let _ = std::fs::remove_dir(dir);
        }
        app.exit(0);
        return Ok("closing".into());
    }
    // Spawn Windows Installer directly. A detached opener may still be
    // waiting on a worker thread when the app exits.
    let installer = std::path::PathBuf::from(std::env::var_os("SystemRoot").ok_or("Windows")?)
        .join("System32")
        .join("msiexec.exe");
    if std::process::Command::new(installer)
        .arg("/i")
        .arg(&path)
        .spawn()
        .is_err()
    {
        app.opener().reveal_item_in_dir(&path).map_err(|_| "open")?;
        return Ok("ready".into());
    }
    app.exit(0);
    Ok("closing".into())
}

fn prompt(lang: &str) -> &'static str {
    match lang {
        "ru"=>"Сохраните работу. Скачать обновление из GitHub Releases и открыть пакет? После запуска MSI текущее окно закроется. Для AppImage откроется папка с новой версией.",
        "es"=>"Guarda los cambios. ¿Descargar de GitHub Releases y abrir el paquete? La aplicación se cerrará al abrir el MSI en Windows. Para AppImage se abrirá la carpeta.",
        "zh"=>"请保存更改。要从 GitHub Releases 下载并打开安装包吗？Windows 启动 MSI 后应用将关闭。AppImage 将打开所在文件夹。",
        "zh-TW"=>"請儲存變更。要從 GitHub Releases 下載並開啟安裝套件嗎？Windows 啟動 MSI 後應用程式將關閉。AppImage 將開啟所在資料夾。",
        "fa"=>"تغییرات را ذخیره کنید. بسته از GitHub Releases دریافت و باز شود؟ در ویندوز پس از اجرای MSI برنامه بسته می‌شود. برای AppImage پوشهٔ فایل باز می‌شود.",
        _=>"Save your work. Download from GitHub Releases and open the package? The app will close when the Windows installer opens. For AppImage the containing folder opens.",
    }
}

#[tauri::command]
pub async fn desktop_update(app: AppHandle, lang: String) -> Result<String, String> {
    run(app, lang).await.map_err(|e| e.to_string())
}

async fn run(
    app: AppHandle,
    lang: String,
) -> Result<String, Box<dyn std::error::Error + Send + Sync>> {
    let client = reqwest::Client::builder()
        .https_only(true)
        .user_agent("JINXPIL-Desktop")
        .timeout(std::time::Duration::from_secs(120))
        .build()?;
    let data = client
        .get(format!(
            "https://api.github.com/repos/{REPO}/releases?per_page=20"
        ))
        .header("Cache-Control", "no-cache")
        .send()
        .await?
        .error_for_status()?
        .bytes()
        .await?;
    let releases: Vec<Value> = serde_json::from_slice(&data)?;
    let current = &app.package_info().version;
    #[cfg(target_os = "linux")]
    let portable = app.env().appimage.is_some();
    #[cfg(windows)]
    let portable = crate::portable::is_portable(&std::env::current_exe()?);
    #[cfg(not(any(windows, target_os = "linux")))]
    let portable = false;
    let (tag, name, asset) = match select(
        &releases,
        current,
        &app.config().identifier,
        std::env::consts::OS,
        std::env::consts::ARCH,
        portable,
    ) {
        Ok(item) => item,
        Err(status) => return Ok(status.into()),
    };
    let size = asset["size"]
        .as_u64()
        .filter(|s| (1..=MAX).contains(s))
        .ok_or("size")?;
    let digest = asset["digest"]
        .as_str()
        .and_then(|s| s.strip_prefix("sha256:"))
        .ok_or("digest")?;
    let question = format!("{current} → {tag}\n{name}\n\n{}", prompt(&lang));
    #[cfg(windows)]
    let question = if portable {
        format!(
            "{current} → {tag}\n{name}\n\n{}\n{}",
            crate::portable::prompt(&lang),
            std::env::current_exe()?.display()
        )
    } else {
        question
    };
    if !app
        .dialog()
        .message(question)
        .title("JINXPIL")
        .buttons(MessageDialogButtons::OkCancel)
        .blocking_show()
    {
        return Ok("cancel".into());
    }
    let mut response = client
        .get(format!(
            "https://github.com/{REPO}/releases/download/{tag}/{name}"
        ))
        .send()
        .await?
        .error_for_status()?;
    let folder = app.path().download_dir()?;
    std::fs::create_dir_all(&folder)?;
    let mut file = tempfile::NamedTempFile::new_in(&folder)?;
    let mut hash = Sha256::new();
    let mut total = 0;
    while let Some(bytes) = response.chunk().await? {
        total += bytes.len() as u64;
        if total > size {
            return Err("size".into());
        }
        hash.update(&bytes);
        file.write_all(&bytes)?;
    }
    if total != size || format!("{:x}", hash.finalize()) != digest {
        return Err("verification".into());
    }
    file.as_file().sync_all()?;
    let dir = tempfile::Builder::new()
        .prefix("JINXPIL-")
        .tempdir_in(folder)?;
    let path = dir.path().join(&name);
    drop(file.persist_noclobber(&path)?);
    let _ = dir.keep();
    if cfg!(target_os = "windows") {
        *app.state::<PendingInstaller>()
            .0
            .lock()
            .map_err(|_| "lock")? = Some((path, digest.to_owned()));
        return Ok("prepared".into());
    }
    #[cfg(target_os = "linux")]
    if name.ends_with(".AppImage") {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&path, std::fs::Permissions::from_mode(0o700))?;
        app.opener().reveal_item_in_dir(&path)?;
        return Ok("ready".into());
    }
    if app
        .opener()
        .open_path(path.to_string_lossy().to_string(), None::<&str>)
        .is_err()
    {
        app.opener().reveal_item_in_dir(&path)?;
    }
    Ok("ready".into())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn partial_release() {
        use serde_json::json;
        for (id, app) in [
            ("io.github.jinxpil.incytool", "INCY-Tool"),
            ("com.jinxpil.networkbuilder", "Network-Builder"),
        ] {
            let portable_name = format!("{app}-17.17.2-Windows-x64.exe");
            assert_eq!(
                package(id, "v17.17.2", "windows", "x86_64", true),
                Some(portable_name)
            );
            let releases = [
                json!({"tag_name":"v17.17.3","assets":[]}),
                json!({"tag_name":"v17.17.4","prerelease":true,"assets":[{"name":format!("{app}-17.17.4-Windows-x64.msi"),"state":"uploaded"}]}),
                json!({"tag_name":"v17.17.2","assets":[{"name":format!("{app}-17.17.2-Windows-x64.msi"),"state":"uploaded"}]}),
            ];
            let check = |v: &str| {
                select(
                    &releases,
                    &version(v).unwrap(),
                    id,
                    "windows",
                    "x86_64",
                    false,
                )
                .map(|p| p.0)
            };
            assert_eq!(check("v17.17.1"), Ok("v17.17.2"));
            assert_eq!(check("v17.17.2"), Err("pending"));
            assert_eq!(check("v17.17.3"), Err("current"));
        }
    }
    #[test]
    fn release_selection() {
        let id = "io.github.jinxpil.incytool";
        assert!(version("v17.17") > version("v17.16.1"));
        assert!(version("v17.17/other").is_none());
        for (platform, arch, portable, suffix) in [
            ("windows", "x86", true, "Windows-x86.exe"),
            ("windows", "aarch64", false, "Windows-arm64.msi"),
            ("linux", "aarch64", false, "Linux-arm64.deb"),
            ("macos", "x86_64", false, "macOS-x64.dmg"),
        ] {
            assert_eq!(
                package(id, "v17.17", platform, arch, portable).unwrap(),
                format!("INCY-Tool-17.17-{suffix}")
            );
        }
        assert!(package(id, "v17.17", "linux", "x86", false).is_none());
        assert_eq!(
            package(id, "v17.17", "windows", "x86_64", false).unwrap(),
            "INCY-Tool-17.17-Windows-x64.msi"
        );
        assert_eq!(
            package(id, "v17.17", "macos", "aarch64", false).unwrap(),
            "INCY-Tool-17.17-macOS-arm64.dmg"
        );
        assert_eq!(
            package(
                "com.jinxpil.networkbuilder",
                "v17.17",
                "linux",
                "x86_64",
                true
            )
            .unwrap(),
            "Network-Builder-17.17-Linux-x64.AppImage"
        );
    }
}
