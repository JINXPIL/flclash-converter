// Windows portable releases are single executables. Never accept a target
// path from the webview. A version in the file name is only a label.
use sha2::{Digest, Sha256};
use std::fs::{self, File, OpenOptions};
use std::io::{self, Seek};
use std::os::windows::fs::OpenOptionsExt;
use std::path::Path;
use std::process::Command;

pub fn is_portable(path: &Path) -> bool {
    let installed = ["ProgramFiles", "ProgramW6432", "ProgramFiles(x86)"]
        .iter()
        .filter_map(std::env::var_os)
        .any(|base| {
            path.ancestors()
                .any(|ancestor| ancestor.as_os_str().eq_ignore_ascii_case(&base))
        });
    !installed
        && !matches!(path.file_name().and_then(|name|name.to_str()),
        Some("Network-Builder.exe"|"INCY-Tool.exe") if matches!(path.parent().and_then(Path::file_name).and_then(|name|name.to_str()),Some("Network Builder"|"INCY Tool")))
}

pub fn prompt(lang: &str) -> &'static str {
    match lang{
        "ru"=>"Заменить переносимый EXE по указанному пути и перезапустить приложение? Имя файла останется прежним.",
        "es"=>"¿Reemplazar el EXE portátil y reiniciar? Se conservarán la ubicación y el nombre.",
        "zh"=>"替换此便携版 EXE 并重新启动？文件名和位置保持不变。",
        "zh-TW"=>"取代此可攜版 EXE 並重新啟動？檔名和位置保持不變。",
        "fa"=>"فایل اجرایی قابل حمل جایگزین و برنامه دوباره اجرا شود؟ نام و مسیر فایل تغییر نمی‌کند.",
        _=>"Replace the portable EXE here and restart? The location and file name will stay the same."
    }
}

// The replacement waits before initializing WebView2, so the old window
// finishes flushing its profile before the new one opens.
pub fn wait_for_previous() {
    use windows_sys::Win32::{
        Foundation::CloseHandle,
        System::Threading::{OpenProcess, WaitForSingleObject, PROCESS_SYNCHRONIZE},
    };
    if std::env::args_os().nth(1).as_deref() != Some(std::ffi::OsStr::new("--wait-for-update")) {
        return;
    }
    let Some(pid) = std::env::args_os()
        .nth(2)
        .and_then(|p| p.to_str()?.parse::<u32>().ok())
    else {
        return;
    };
    // SAFETY: synchronize-only handle, used locally and closed once.
    unsafe {
        let process = OpenProcess(PROCESS_SYNCHRONIZE, 0, pid);
        if !process.is_null() {
            let status = WaitForSingleObject(process, 15000);
            CloseHandle(process);
            if status != 0 {
                return;
            }
        }
    }
    if let (Ok(target), Some(token)) = (std::env::current_exe(), std::env::args_os().nth(3)) {
        if let Some(token) = token.to_str() {
            cleanup(&target, token);
        }
    }
}

// Accept only a random identifier. Never take a path from launch arguments.
fn cleanup(target: &Path, token: &str) {
    if token.len() != 16 || !token.bytes().all(|b| b.is_ascii_alphanumeric()) {
        return;
    }
    let backup = target.with_file_name(format!(".jinxpil-update-{token}.bak"));
    for _ in 0..10 {
        match fs::remove_file(&backup) {
            Err(e) if e.kind() == io::ErrorKind::PermissionDenied => {
                std::thread::sleep(std::time::Duration::from_millis(50))
            }
            _ => break,
        }
    }
}

pub fn restart(target: &Path, source: &mut File, expected: &str) -> io::Result<()> {
    replace(target, source, expected, |path, token| {
        Command::new(path)
            .arg("--wait-for-update")
            .arg(std::process::id().to_string())
            .arg(token)
            .spawn()?;
        Ok(())
    })
}

fn verify(path: &Path, expected: &str) -> io::Result<File> {
    // Deny writes and deletion while verifying the installed image and spawning it.
    let mut file = OpenOptions::new().read(true).share_mode(1).open(path)?;
    let mut hash = Sha256::new();
    io::copy(&mut file, &mut hash)?;
    if format!("{:x}", hash.finalize()) != expected {
        return Err(io::Error::other("Invalid update digest"));
    }
    Ok(file)
}

fn replace(
    target: &Path,
    source: &mut File,
    expected: &str,
    launch: impl FnOnce(&Path, &str) -> io::Result<()>,
) -> io::Result<()> {
    let parent = target
        .parent()
        .ok_or_else(|| io::Error::other("Missing directory"))?;
    let staging = tempfile::Builder::new()
        .prefix("")
        .rand_bytes(16)
        .tempdir_in(parent)?;
    let next = staging.path().join("next.exe");
    let token = staging.path().file_name().unwrap().to_str().unwrap();
    let previous = parent.join(format!(".jinxpil-update-{token}.bak"));
    source.rewind()?;
    {
        let mut output = File::create_new(&next)?;
        io::copy(source, &mut output)?;
        output.sync_all()?;
    }
    drop(verify(&next, expected)?);
    // Windows permits a running image to be renamed but not overwritten.
    // Keep the old image even if a lock prevents rolling back.
    fs::rename(target, &previous)?;

    let result = (|| {
        fs::rename(&next, target)?;
        let _guard = verify(target, expected)?;
        launch(target, token)
    })();
    if result.is_err() {
        fs::rename(&previous, target)?;
    }

    result
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::Write;

    #[test]
    fn windows_locations() {
        for name in ["Network-Builder", "INCY-Tool"] {
            assert!(is_portable(
                &std::env::temp_dir().join(format!("{name}-17.17.4-Windows-x64.exe"))
            ));
            assert!(!is_portable(
                &std::path::PathBuf::from(std::env::var_os("ProgramFiles").unwrap())
                    .join(format!("{name}.exe"))
            ));
        }
    }

    #[test]
    fn rollback_and_verification() {
        let folder = tempfile::tempdir().unwrap();
        let target = folder.path().join("Мой проект 1.exe");
        fs::write(&target, b"previous").unwrap();
        let mut source = tempfile::tempfile().unwrap();
        source.write_all(b"new").unwrap();
        let digest = format!("{:x}", Sha256::digest(b"new"));
        assert!(replace(&target, &mut source, "wrong", |_, _| panic!()).is_err());
        assert_eq!(fs::read(&target).unwrap(), b"previous");
        assert!(
            replace(&target, &mut source, &digest, |_, _| Err(io::Error::other(
                "launch"
            )))
            .is_err()
        );
        assert_eq!(fs::read(&target).unwrap(), b"previous");
        let _lock = OpenOptions::new()
            .read(true)
            .share_mode(1)
            .open(&target)
            .unwrap();
        assert!(replace(&target, &mut source, &digest, |_, _| panic!()).is_err());
        assert_eq!(fs::read(&target).unwrap(), b"previous");
    }
    #[test]
    fn replace_running_image() {
        let folder = tempfile::tempdir().unwrap();
        let target = folder.path().join("Программа 1.exe");
        let system =
            std::path::PathBuf::from(std::env::var_os("SystemRoot").unwrap()).join("System32");
        fs::copy(system.join("cmd.exe"), &target).unwrap();
        let mut old = Command::new(&target)
            .args(["/d", "/q"])
            .stdin(std::process::Stdio::piped())
            .stdout(std::process::Stdio::null())
            .spawn()
            .unwrap();
        let mut source = File::open(system.join("hostname.exe")).unwrap();
        let mut hash = Sha256::new();
        io::copy(&mut source, &mut hash).unwrap();
        let digest = format!("{:x}", hash.finalize());
        assert!(old.try_wait().unwrap().is_none());
        let mut key = String::new();
        let result = replace(&target, &mut source, &digest, |path, token| {
            key = token.to_owned();
            assert!(Command::new(path).output()?.status.success());
            Ok(())
        });
        old.wait().unwrap();
        result.unwrap();
        cleanup(&target, &key);
        verify(&target, &digest).unwrap();
        assert_eq!(folder.path().read_dir().unwrap().count(), 1);
    }
}
