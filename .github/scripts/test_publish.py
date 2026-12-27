"""Offline release simulation, including a failed job and a retry."""
import hashlib
import json
import os
from pathlib import Path
import tempfile
from unittest.mock import patch

os.environ.update(TAG="v17.16", GH_REPO="test/local", GITHUB_RUN_ID="42",
                  CHECKSUM_SCRIPT=str(Path(__file__).with_name("checksums.py").resolve()))
import publish
from collect import TARGETS

publish.release_id = "123"
files = {"manual.zip": b"manual"}
history = []
builds = ["apk-INCY-Tool", "desktop-Network-Builder-x86_64-pc-windows-msvc", "docker-arm64"]
names = ["INCY-Tool-17.16.apk", "Network-Builder-17.16-Windows-x64.exe", "image.tar.gz"]


def fake(*args):
    if args[0] == "api":
        if "artifacts?" in args[-1]:
            return json.dumps({"artifacts": [{"id": i, "name": n} for i, n in enumerate(builds)]})
        return json.dumps([[{"name": n, "state": "uploaded",
                             "digest": "sha256:" + hashlib.sha256(v).hexdigest()}
                            for n, v in files.items()]])
    if args[0] == "run":
        name = args[4]
        if name == builds[1] and broken:
            raise RuntimeError("simulated failure")
        (Path(args[-1]) / names[builds.index(name)]).write_bytes(b"binary")
        return
    assert args[:2] == ("release", "upload")
    for item in args[3:]:
        if item == "--clobber":
            continue
        path = Path(item)
        if path.name == publish.SUMS:
            expected = "".join(f"{hashlib.sha256(files[n]).hexdigest()}  {n}\n"
                               for n in sorted(files) if n != publish.SUMS)
            assert path.read_text("utf8") == expected
            history.append(set(files) - {publish.SUMS})
        else:
            assert path.name not in files
        files[path.name] = path.read_bytes()


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp, patch.object(publish, "gh", fake):
        os.chdir(tmp)
        publish.OUT.mkdir()
        html = publish.OUT / "INCY_Tool.html"
        html.write_bytes(b"html")
        publish.publish([html])
        broken = True
        assert publish.collect(set()) == [builds[1]]
        assert history[0] == {"manual.zip", html.name}
        assert history[1] == history[0] | {names[0]}
        assert history[2] == history[1] | {names[2]}
        broken = False
        assert not publish.collect(set())
        assert history[-1] == history[0] | set(names)
        # Exercise every artifact name emitted by the desktop matrix.
        builds[:] = [f"desktop-{app}-{target}" for app in ("Network-Builder", "INCY-Tool")
                     for target in TARGETS]
        names[:] = [f"{app}-17.16-{system}-{cpu}.{formats[0]}"
                    for app in ("Network-Builder", "INCY-Tool")
                    for system, cpu, formats in TARGETS.values()]
        seen = set()
        assert not publish.collect(seen)
        assert len(seen) == 14 and set(names) <= files.keys()
        try:
            publish.verify_desktop()
        except SystemExit as error:
            assert "INCY-Tool-17.16-Windows-x64.msi" in str(error)
        else:
            raise AssertionError("Incomplete release passed the final check")
        for app in ("Network-Builder", "INCY-Tool"):
            for system, cpu, formats in TARGETS.values():
                for ext in formats[1:]:
                    files[f"{app}-17.16-{system}-{cpu}.{ext}"] = b"binary"
        publish.publish([])
        publish.verify_desktop()
        assert b"INCY-Tool-17.16-Windows-x64.exe" in files[publish.SUMS]
        os.chdir(Path(__file__).resolve().parent)
