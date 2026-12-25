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
        "windows" => ("Windows", "msi"),
        "macos" => ("macOS", "dmg"),
        "linux" if portable => ("Linux", "AppImage"),
        "linux" => ("Linux", "deb"),
        _ => return None,
    };
    let cpu = match arch {
        "x86_64" => "x64",
        "aarch64" => "arm64",
        _ => return None,
    };
    Some(format!("{app}-{}-{os}-{cpu}.{ext}", tag.strip_prefix('v')?))
}

fn prompt(lang: &str) -> &'static str {
    match lang {
        "ru"=>"Сохраните работу. Скачать обновление из GitHub Releases и открыть пакет? В Windows используется MSI. Для AppImage откроется папка с новой версией.",
        "es"=>"Guarda los cambios. ¿Descargar de GitHub Releases y abrir el paquete? Windows usa MSI. Para AppImage se abrirá la carpeta.",
        "zh"=>"请保存更改。要从 GitHub Releases 下载并打开安装包吗？Windows 使用 MSI。AppImage 将打开所在文件夹。",
        "zh-TW"=>"請儲存變更。要從 GitHub Releases 下載並開啟安裝套件嗎？Windows 使用 MSI。AppImage 將開啟所在資料夾。",
        "fa"=>"تغییرات را ذخیره کنید. بسته از GitHub Releases دریافت و باز شود؟ در ویندوز MSI و برای AppImage پوشهٔ فایل باز می‌شود.",
        _=>"Save your work. Download from GitHub Releases and open the package? Windows uses MSI. For AppImage the containing folder opens.",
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
            "https://api.github.com/repos/{REPO}/releases/latest"
        ))
        .send()
        .await?
        .error_for_status()?
        .bytes()
        .await?;
    let release: Value = serde_json::from_slice(&data)?;
    let tag = release["tag_name"].as_str().ok_or("tag")?;
    let current = &app.package_info().version;
    if version(tag).ok_or("version")? <= *current {
        return Ok("current".into());
    }
    #[cfg(target_os = "linux")]
    let portable = app.env().appimage.is_some();
    #[cfg(not(target_os = "linux"))]
    let portable = false;
    let name = package(
        &app.config().identifier,
        tag,
        std::env::consts::OS,
        std::env::consts::ARCH,
        portable,
    )
    .ok_or("platform")?;
    let Some(asset) = release["assets"]
        .as_array()
        .ok_or("assets")?
        .iter()
        .find(|a| a["name"] == name && a["state"] == "uploaded")
    else {
        return Ok("pending".into());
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
    fn release_selection() {
        let id = "io.github.jinxpil.incytool";
        assert!(version("v17.17") > version("v17.16.1"));
        assert!(version("v17.17/other").is_none());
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
