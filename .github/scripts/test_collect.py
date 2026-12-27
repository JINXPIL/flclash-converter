"""Exercise package naming and architecture checks without cross-compiling."""
import os
import plistlib
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from collect import TARGETS, collect, verify


class Packages(unittest.TestCase):
    def test_matrix(self):
        names = set()
        for app in ("INCY-Tool", "Network-Builder"):
            for target, (system, cpu, formats) in TARGETS.items():
                with self.subTest(app=app, target=target), tempfile.TemporaryDirectory() as tmp:
                    with patch.dict(os.environ, APP=app, APP_TARGET=target,
                                    RUNNER_OS=system, TAG="v17.19.5"):
                        cwd = Path.cwd()
                        try:
                            os.chdir(tmp)
                            self.build(target, cpu, app, formats)
                            expected = {f"{app}-17.19.5-{system}-{cpu}.{ext}" for ext in formats}
                            self.assertEqual({p.name for p in Path("packages").iterdir()}, expected)
                            self.assertFalse(names & expected)
                            names.update(expected)
                        finally:
                            os.chdir(cwd)
        self.assertEqual(len(names), 22)

    def build(self, target, cpu, app, formats):
        root = Path("incy-tool/src-tauri/target") / target / "release"
        root.mkdir(parents=True)
        for ext in formats:
            if ext == "exe":
                exe = root / (app + ".exe")
                machine = {"x64": b"\x64\x86", "x86": b"\x4c\x01", "arm64": b"\x64\xaa"}[cpu]
                exe.write_bytes(b"MZ" + bytes(58) + b"\x40\0\0\0PE\0\0" + machine)
                with self.assertRaises(ValueError):
                    verify(exe, "arm64" if cpu == "x64" else "x64")
                continue
            folder = root / "bundle" / ext.lower()
            folder.mkdir(parents=True)
            (folder / ("test." + ext)).write_bytes(b"fixture")
            if ext == "dmg":
                contents = root / "bundle/macos/test.app/Contents"
                contents.mkdir(parents=True)
                (contents / "Info.plist").write_bytes(plistlib.dumps({"CFBundleExecutable": app}))
        with patch("subprocess.check_output", return_value="amd64" if cpu == "x64" else cpu) as deb, \
                patch("subprocess.run") as mac:
            collect()
            if "deb" in formats:
                deb.assert_called_once()
            if "dmg" in formats:
                mac.assert_called_once_with(["lipo", contents / "MacOS" / app, "-verify_arch",
                                             "arm64" if cpu == "arm64" else "x86_64"], check=True)


if __name__ == "__main__":
    unittest.main()
