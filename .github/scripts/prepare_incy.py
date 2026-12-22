"""Prepare the archived INCY Tauri project for a desktop preview."""
import json
import os
from pathlib import Path
import re
import shutil
import zipfile

version = os.environ["APP_VERSION"]
if not re.fullmatch(r"(?:0|[1-9][0-9]{0,4})(?:\.(?:0|[1-9][0-9]{0,4})){2}", version):
    raise ValueError("Expected major.minor.patch")
if any(int(n) > limit for n, limit in zip(version.split("."), [255, 255, 65535])):
    raise ValueError("Version exceeds the Windows installer limits")
target = Path("incy-tool")
target.mkdir()
with zipfile.ZipFile("incy-tool-tauri.zip") as archive:
    for info in archive.infolist():
        parts = info.filename.split("/")
        if parts[0] != target.name or any(p in {".", ".."} or ":" in p or "\\" in p for p in parts):
            raise ValueError("Unexpected archive path")
        if info.is_dir() or parts[1] == ".github":
            continue
        dest = Path(*parts)
        if not dest.resolve().is_relative_to(target.resolve()):
            raise ValueError("Path outside staging folder")
        dest.parent.mkdir(parents=True, exist_ok=True)
        with archive.open(info) as origin, dest.open("xb") as out:
            shutil.copyfileobj(origin, out)

shutil.copyfile("INCY_Tool.html", target / "index.html")
cfg = target / "src-tauri/tauri.conf.json"
settings = json.loads(cfg.read_text(encoding="utf-8"))
if settings["identifier"] != "io.github.jinxpil.incytool":
    raise ValueError("Unexpected Tauri identifier")
settings["version"] = version
cfg.write_text(json.dumps(settings, indent=2), encoding="utf-8")
print("INCY Tool", version)
