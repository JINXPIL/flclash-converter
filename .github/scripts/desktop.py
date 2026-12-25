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
cfg.write_text(json.dumps(settings,indent=2),encoding="utf8")

# Both shells share the same restricted updater. No path or URL comes from JS.
native = root / "src-tauri"
shutil.copyfile("desktop/update.rs", native / "src/update.rs")
shutil.copyfile("desktop/languages.rs", native / "src/languages.rs")
shutil.copyfile("desktop/portable.rs", native / "src/portable.rs")
lib = native / "src/lib.rs"
rust = lib.read_text("utf8")
start = "pub fn run() {"
if rust.count(start) != 1:
    raise ValueError("Unexpected Tauri entry point")
rust = rust.replace(start, start + "\n    #[cfg(windows)] portable::wait_for_previous();")
entry = ".invoke_handler(tauri::generate_handler!["
if rust.count(entry) != 1:
    raise ValueError("Unexpected Tauri command registration")
lib.write_text(rust.replace(entry, ".manage(update::PendingInstaller::default())\n        " + entry + "\n            update::desktop_update,\n            update::launch_update,\n            languages::preferred_languages,") + "\nmod update;\nmod languages;\n#[cfg(windows)] mod portable;\n", "utf8")
manifest = native / "Cargo.toml"
deps = 'serde_json = "1"\nsemver = "1"\nsha2 = "0.10"\ntempfile = "3.27"\n'
manifest.write_text(manifest.read_text("utf8").replace("[dependencies]\n", "[dependencies]\n" + deps), "utf8")
with manifest.open("a", encoding="utf8") as f:
    f.write("""\n[target.'cfg(windows)'.dependencies]
windows-sys = { version = "0.61", features = ["Win32_Globalization", "Win32_System_Threading"] }
""")
