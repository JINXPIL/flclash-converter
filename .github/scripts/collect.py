"""Only publish the intended installers, with unique names per target."""
from pathlib import Path
import os, shutil
release = Path("incy-tool/src-tauri/target/release")
os_name = os.environ["RUNNER_OS"]
app = os.environ["APP"]
prefix = "-".join([app,os.environ["TAG"][1:],os_name,os.environ["RUNNER_ARCH"].lower()])
formats = {"Windows":["exe","msi"], "Linux":["AppImage","deb"], "macOS":["dmg"]}
out = Path("packages")
out.mkdir()
for suffix in formats[os_name]:
    if suffix == "exe":
        source = release/(app+".exe")
    else:
        source, = (release/"bundle"/suffix.lower()).glob("*."+suffix)
    if not source.is_file() or source.stat().st_size == 0:
        raise RuntimeError(source)
    shutil.copyfile(source,out/(prefix+"."+suffix))
