"""Prepare the Tauri shell from the checked-in source archive."""
import json, os, re, runpy, shutil, subprocess, sys
from pathlib import Path

app = os.environ["APP"]
if app not in ("Network-Builder","INCY-Tool"):
    raise ValueError(app)
if "TAG" in os.environ:
    tag = os.environ["TAG"]
    if not re.fullmatch(r"v[0-9]{1,3}[.][0-9]{1,2}([.][0-9]{1,2})?",tag):
        raise ValueError(tag)
    parts = tag[1:].split(".")
    os.environ["APP_VERSION"] = ".".join(str(int(x)) for x in (parts+["0"])[:3])
version = os.environ["APP_VERSION"]
runpy.run_path(".github/scripts/prepare_incy.py")
root = Path("incy-tool")
cfg = root/"src-tauri/tauri.conf.json"
settings = json.loads(cfg.read_text(encoding="utf8"))
settings["mainBinaryName"] = app
if app == "Network-Builder":
    subprocess.run([sys.executable,"android/build.py","v"+version],check=True,
                   env={**os.environ,"NB_DESKTOP":"1"})
    settings.update(productName="Network Builder",identifier="com.jinxpil.networkbuilder")
    settings["app"]["windows"][0].update(title="Network Builder",width=1120,height=800)
    settings["bundle"]["shortDescription"]="Network configuration editor"
    shutil.copyfile("pwa/network-512.png",root/"assets/app-icon.png")
    shutil.copyfile("build-android/assets/index.html",root/"index.html")
    with (root/"scripts/copy-web.mjs").open("a",encoding="utf8") as f:
        f.write("\nfor(const name of ['qr.js','native.js','yaml.js','LICENSE']) await copyFileSync(join(root,'../build-android/assets',name),join(root,'dist',name));\n")
    lib = root/"src-tauri/src/lib.rs"
    rust = lib.read_text(encoding="utf8")
    rust = rust.replace("            open_link,\n","").replace("            clip_write,\n            clip_read,\n            http_get\n","")
    lib.write_text(rust,encoding="utf8")
else:
    page = root/"index.html"
    html = re.sub(r"<!-- PWA -->.*?<!-- /PWA -->","",page.read_text(encoding="utf8"),flags=re.S)
    page.write_text(html.replace("const INCY_WEB_URL = '';","const INCY_WEB_URL = 'https://jinxpil.github.io/flclash-converter/INCY_Tool.html';"),encoding="utf8")
settings["app"]["windows"][0]["title"] = f'{settings["productName"]} v{version} · JINXPIL'
settings["bundle"]["publisher"] = "JINXPIL"
settings["bundle"]["copyright"] = "© JINXPIL"
page = root / "index.html"
page.write_text(re.sub(r'v[0-9.]+(?= · JINXPIL)', 'v'+version, page.read_text("utf8")), "utf8")
settings["bundle"]["fileAssociations"] = [
    {"ext": exts, "name": label, "mimeType": mime, "role": "Editor"}
    for exts, label, mime in [
        (["json"], "JSON", "application/json"),
        (["yaml","yml"], "YAML", "application/yaml"),
        (["conf","txt"], "Text", "text/plain"),
    ]
]
cfg.write_text(json.dumps(settings,indent=2),encoding="utf8")

# Both shells share the same restricted updater. No path or URL comes from JS.
native = root / "src-tauri"
shutil.copyfile("desktop/documents.rs", native / "src/documents.rs")
shutil.copyfile("desktop/update.rs", native / "src/update.rs")
shutil.copyfile("desktop/languages.rs", native / "src/languages.rs")
shutil.copyfile("desktop/portable.rs", native / "src/portable.rs")
lib = native / "src/lib.rs"
rust = lib.read_text("utf8")
start = "pub fn run() {"
if rust.count(start) != 1:
    raise ValueError("Unexpected Tauri entry point")
rust = rust.replace(start, start + "\n    #[cfg(windows)] portable::wait_for_previous();")
if app == "Network-Builder":
    # Keep the JS opener plugin blocked. Only these two built-in destinations are valid.
    rust += """
#[tauri::command]
fn open_release_page(app: tauri::AppHandle, rules: bool) -> Result<(), String> {
    let url = if rules {
        "https://github.com/MetaCubeX/meta-rules-dat/releases"
    } else {
        "https://github.com/MetaCubeX/mihomo/releases"
    };
    app.opener().open_url(url, None::<&str>).map_err(|e| e.to_string())
}
"""
    rust = rust.replace("tauri::generate_handler![", "tauri::generate_handler![open_release_page,")
entry = ".invoke_handler(tauri::generate_handler!["
if rust.count(entry) != 1:
    raise ValueError("Unexpected Tauri command registration")
# macOS delivers Finder files through an event, including while already running.
runner = '.run(tauri::generate_context!())'
if rust.count(runner) != 1:
    raise ValueError("Unexpected Tauri runner")
rust = rust.replace(runner, """.build(tauri::generate_context!())
        .map(|app| app.run(|_app, _event| {
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Opened { urls } = _event {
                use tauri::Manager;
                if let Ok(mut queue) = _app.state::<documents::Documents>().0.lock() {
                    queue.extend(urls.into_iter().filter_map(|u| u.to_file_path().ok()).take(12));
                }
                if let Some(view) = _app.get_webview_window("main") {
                    let _ = view.eval("window.dispatchEvent(new Event('documents-ready'))");
                }
            }
        }))""")
lib.write_text(rust.replace(entry, ".manage(documents::Documents::from_args())\n        .manage(update::PendingInstaller::default())\n        " + entry + "\n            documents::startup_documents,\n            update::desktop_update,\n            update::launch_update,\n            languages::preferred_languages,") + "\nmod documents;\nmod update;\nmod languages;\n#[cfg(windows)] mod portable;\n", "utf8")
manifest = native / "Cargo.toml"
deps = 'serde_json = "1"\nsemver = "1"\nsha2 = "0.10"\ntempfile = "3.27"\n'
manifest.write_text(manifest.read_text("utf8").replace("[dependencies]\n", "[dependencies]\n" + deps), "utf8")
with manifest.open("a", encoding="utf8") as f:
    f.write("""\n[target.'cfg(windows)'.dependencies]
windows-sys = { version = "0.61", features = ["Win32_Globalization", "Win32_System_Threading"] }
""")
