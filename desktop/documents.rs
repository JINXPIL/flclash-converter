use serde_json::{json, Value};
use std::io::Read;
use std::path::PathBuf;
use std::sync::Mutex;

const LIMIT: u64 = 5 * 1024 * 1024;
#[derive(Default)]
pub struct Documents(pub Mutex<Vec<PathBuf>>);

impl Documents {
    pub fn from_args() -> Self {
        let paths = std::env::args_os()
            .skip(1)
            .take(12)
            .map(PathBuf::from)
            .filter(|p| p.is_absolute())
            .collect();
        Self(Mutex::new(paths))
    }
}

// Only startup arguments and OS file-open events may supply paths.
fn read_files(paths: Vec<PathBuf>) -> Vec<Value> {
    let mut remaining = LIMIT;
    let mut result = Vec::new();
    for path in paths.into_iter().take(12) {
        let ext = path
            .extension()
            .and_then(|v| v.to_str())
            .unwrap_or("")
            .to_ascii_lowercase();
        if !matches!(ext.as_str(), "json" | "yml" | "yaml" | "txt" | "conf") {
            continue;
        }
        let read = || -> std::io::Result<String> {
            if !path.symlink_metadata()?.is_file() {
                return Err(std::io::Error::other("Not a regular file"));
            }
            let mut text = String::new();
            std::fs::File::open(&path)?
                .take(remaining + 1)
                .read_to_string(&mut text)?;
            if text.len() as u64 > remaining || text.contains('\0') {
                return Err(std::io::Error::other("Invalid text"));
            }
            Ok(text)
        };
        match read() {
            Ok(text) => {
                remaining -= text.len() as u64;
                let name = path.file_name().unwrap_or_default().to_string_lossy();
                result.push(json!({"name":name,"text":text.trim_start_matches('\u{feff}')}));
            }
            Err(_) => result.push(Value::Null),
        }
    }
    result
}

#[tauri::command]
pub async fn startup_documents(state: tauri::State<'_, Documents>) -> Result<Vec<Value>, String> {
    let paths = std::mem::take(&mut *state.0.lock().map_err(|_| "lock")?);
    tauri::async_runtime::spawn_blocking(move || read_files(paths))
        .await
        .map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn only_text_documents() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("тест.JSON");
        std::fs::write(&path, "\u{feff}{}").unwrap();
        let bad = dir.path().join("bad.yaml");
        std::fs::write(&bad, [0xff]).unwrap();
        let rows = read_files(vec![path, bad, dir.path().join("skip.exe")]);
        assert_eq!(
            rows,
            vec![json!({"name":"тест.JSON","text":"{}"}), Value::Null]
        );
    }
}
