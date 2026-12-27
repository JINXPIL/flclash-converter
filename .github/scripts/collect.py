"""Only publish verified native packages. Cross builds must use the target CPU."""
from pathlib import Path
import os
import shutil
import subprocess
import sys

TARGETS = {
    "x86_64-pc-windows-msvc": ("Windows", "x64", ("exe", "msi")),
    "aarch64-pc-windows-msvc": ("Windows", "arm64", ("exe", "msi")),
    "i686-pc-windows-msvc": ("Windows", "x86", ("exe", "msi")),
    "x86_64-unknown-linux-gnu": ("Linux", "x64", ("AppImage", "deb")),
    "aarch64-unknown-linux-gnu": ("Linux", "arm64", ("deb",)),
    "x86_64-apple-darwin": ("macOS", "x64", ("dmg",)),
    "aarch64-apple-darwin": ("macOS", "arm64", ("dmg",)),
}


def verify(source, cpu):
    if source.suffix == ".exe":
        with source.open("rb") as f:
            if f.read(2) != b"MZ":
                raise ValueError(source)
            f.seek(60)
            f.seek(int.from_bytes(f.read(4), "little"))
            if f.read(4) != b"PE\0\0":
                raise ValueError(source)
            machine = int.from_bytes(f.read(2), "little")
            if machine != {"x86": 0x14C, "x64": 0x8664, "arm64": 0xAA64}[cpu]:
                raise ValueError(f"{source}: machine {machine:x}, expected {cpu}")
    elif source.suffix == ".deb":
        arch = subprocess.check_output(["dpkg-deb", "-f", source, "Architecture"], text=True).strip()
        if arch != {"x64": "amd64", "arm64": "arm64"}[cpu]:
            raise ValueError(f"{source}: {arch}, expected {cpu}")
    elif source.suffix == ".dmg":
        # Tauri produces the .app alongside the DMG.
        bundle, = (source.parents[1] / "macos").glob("*.app")
        import plistlib
        binary = plistlib.loads((bundle / "Contents/Info.plist").read_bytes())["CFBundleExecutable"]
        subprocess.run(["lipo", bundle / "Contents/MacOS" / binary,
                        "-verify_arch", "x86_64" if cpu == "x64" else "arm64"], check=True)


def missing_desktop(tag, uploaded):
    expected = {
        f"{app}-{tag[1:]}-{system}-{cpu}.{ext}"
        for app in ("Network-Builder", "INCY-Tool")
        for system, cpu, formats in TARGETS.values()
        for ext in formats
    }
    return sorted(expected.difference(uploaded))


def collect():
    target = os.environ["APP_TARGET"]
    os_name, cpu, formats = TARGETS[target]
    if os.environ["RUNNER_OS"] != os_name:
        raise ValueError(target)
    release = Path("incy-tool/src-tauri/target") / target / "release"
    app = os.environ["APP"]
    prefix = "-".join([app, os.environ["TAG"][1:], os_name, cpu])
    out = Path("packages")
    out.mkdir()
    for suffix in formats:
        if suffix == "exe":
            source = release / (app + ".exe")
        else:
            source, = (release / "bundle" / suffix.lower()).glob("*." + suffix)
        if not source.is_file() or source.stat().st_size == 0:
            raise RuntimeError(source)
        verify(source, cpu)
        shutil.copyfile(source, out / (prefix + "." + suffix))


if __name__ == "__main__":
    if sys.argv[1:] == ["--check"]:
        names = set(sys.stdin.read().splitlines())
        sys.exit(int("SHA256SUMS.txt" not in names or bool(missing_desktop(os.environ["TAG"], names))))
    else:
        collect()
