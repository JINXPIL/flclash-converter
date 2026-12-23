"""Build the public assets of a checked-out Network Builder tag."""
import hashlib
from pathlib import Path
import re
import shutil
import sys
import zipfile

tag = sys.argv[1]
if not re.fullmatch(r"v[0-9]+(?:\.[0-9]+)*(?:[+-][A-Za-z0-9.-]+)?", tag):
    raise SystemExit("Invalid release tag")
out = Path("release-files")
out.mkdir()  # refuse to mix old and new builds
assets = {
    "index.html": "Network-Builder-" + tag[1:] + ".html",
    "INCY_Tool.html": "INCY_Tool.html",
    "install.html": "install.html",
    "HAPP/DEFAULT.json": "HAPP-DEFAULT.json",
    "INCY/DEFAULT.json": "INCY-DEFAULT.json",
    "HAPP/HAPP_INSTALL.DEEPLINK": "HAPP_INSTALL.DEEPLINK",
    "INCY/INCY_INSTALL.DEEPLINK": "INCY_INSTALL.DEEPLINK",
    "Throne/Throne_INSTALL.DEEPLINK": "Throne_INSTALL.DEEPLINK",
    "MIHOMO/ULTIMATE.yml": "ULTIMATE.yml",
    "MIHOMO/routing.yaml": "routing.yaml",
    "incy-tool-tauri.zip": "incy-tool-tauri.zip",
}
def regular(p):
    if not p.is_file() or p.is_symlink() or p.resolve() != p.absolute() or not p.stat().st_size:
        raise SystemExit(f"Invalid or missing file: {p}")
    return p

def copy(p, name):
    if (out / name).exists() or name == "SHA256SUMS.txt":
        raise SystemExit(f"Duplicate asset: {name}")
    shutil.copyfile(regular(p), out / name)

for source, target in assets.items():
    copy(Path(source), target)

docs = ["README.md", "README.en.md", "README.es.md", "README.fa.md",
        "README.zh.md", "README.zh-TW.md"]
paths = [Path(p) for p in assets if not p.endswith(".zip")]
paths += [Path("RELEASING.md"),Path("sw.js"),*sorted(Path("pwa").glob("*.webmanifest")),*sorted(Path("pwa").glob("*.png"))]
paths += [Path(name) for name in docs]
paths += [Path(name) for name in ("Dockerfile", ".dockerignore", "compose.yaml",
    "docker/web.py", "docker/test.py", "docker/nginx.conf", "docker/js-yaml.LICENSE", "docker/yaml.js", "docker/README.md")]
paths += [Path("Throne") / name.replace("README", "Throne") for name in docs]
paths += sorted(p for p in Path("media").iterdir() if p.name.endswith(".tar.gz") or p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp", ".gif"})
with zipfile.ZipFile(out / f"Network-Builder-{tag}.zip", "x", zipfile.ZIP_DEFLATED) as z:
    for p in paths:
        z.writestr(zipfile.ZipInfo(p.as_posix()), regular(p).read_bytes(), zipfile.ZIP_DEFLATED)

# Only explicitly staged installers for this tag. Never copy binaries from an older release.
for p in sorted((Path("release-assets") / tag).glob("*")):
    if p.name.endswith(".tar.gz") or p.suffix.lower() in {".apk", ".msi", ".exe", ".dmg", ".deb", ".appimage", ".zip"}:
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]*", p.name):
            raise SystemExit(f"Use an ASCII asset name without spaces: {p.name}")
        copy(p, p.name)
files = sorted(out.iterdir())
with (out / "SHA256SUMS.txt").open("w", encoding="utf-8", newline="\n") as sums:
    for p in files:
        with p.open("rb") as f:
            digest = hashlib.file_digest(f, "sha256").hexdigest()
        sums.write(f"{digest}  {p.name}\n")
        print(p.name)
