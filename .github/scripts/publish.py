"""One writer per tag, read-only tokens for all build jobs."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time

from collect import missing_desktop

TAG = os.environ["TAG"]
RUN = os.environ["GITHUB_RUN_ID"]
API = "repos/" + os.environ["GH_REPO"]
OUT = Path("release-files")
SUMS = "SHA256SUMS.txt"


def gh(*args):
    return subprocess.check_output(["gh", *args], text=True)


def assets():
    pages = json.loads(gh("api", "--paginate", "--slurp",
                          f"{API}/releases/{release_id}/assets?per_page=100"))
    return [a for page in pages for a in page if a["state"] == "uploaded"]


def publish(files):
    actual = assets()
    known = {a["name"] for a in actual}
    pending = [p for p in files if p.name != SUMS and p.name not in known]
    if pending:
        gh("release", "upload", TAG, *map(str, pending))
        actual = assets()
    missing = {p.name for p in pending} - {a["name"] for a in actual}
    if missing:
        raise RuntimeError(f"Missing uploads: {missing}")
    with tempfile.TemporaryDirectory() as tmp:
        snapshot = Path(tmp) / "assets.json"
        snapshot.write_text(json.dumps({"assets": actual}), encoding="utf8")
        subprocess.run([sys.executable, os.environ["CHECKSUM_SCRIPT"], snapshot], check=True)
    gh("release", "upload", TAG, str(OUT / SUMS), "--clobber")
    print("Published:", sorted(a["name"] for a in actual), flush=True)


def collect(seen):
    failed = []
    data = json.loads(gh("api", f"{API}/actions/runs/{RUN}/artifacts?per_page=100"))
    for item in sorted(data["artifacts"], key=lambda a: not a["name"].startswith("apk-")):
        name = item["name"]
        if item["id"] in seen or not re.fullmatch(r"(apk|desktop|docker)-[A-Za-z0-9_-]+", name):
            continue
        try:
            with tempfile.TemporaryDirectory() as tmp:
                gh("run", "download", RUN, "--name", name, "--dir", tmp)
                files = list(Path(tmp).iterdir())
                for f in files:
                    if not f.is_file() or f.is_symlink() or not f.stat().st_size or not re.fullmatch(
                            r"[A-Za-z0-9][A-Za-z0-9._-]*\.(apk|exe|msi|AppImage|deb|dmg|tar\.gz)", f.name):
                        raise ValueError(f"Unexpected file in {name}")
                if not files:
                    raise ValueError(f"Empty artifact: {name}")
                publish(files)
                seen.add(item["id"])
        except (ValueError, RuntimeError, subprocess.CalledProcessError) as exc:
            print(f"::warning::{name}: {exc}", flush=True)
            failed.append(name)
    return failed


def verify_desktop():
    missing = missing_desktop(TAG, {a["name"] for a in assets()})
    if missing:
        sys.exit(f"::error::Missing desktop packages: {', '.join(missing)}. "
                 f"Run Release files from main with tag {TAG} to add missing files.")


def stream():
    seen = set()
    errors = 0
    while True:
        try:
            jobs = json.loads(gh("api", f"{API}/actions/runs/{RUN}/jobs?per_page=100"))["jobs"]
            end = next((j for j in jobs if j["name"] == "Builds finished" and
                        j["status"] == "completed"), None)
            failed = collect(seen)
            if end and failed:
                raise RuntimeError(f"Unpublished artifacts: {failed}")
            if end:
                publish([])
                verify_desktop()
                if end["conclusion"] != "success":
                    sys.exit("Some builds failed. Ready files are attached. Run Release files from main with the same tag.")
                return
            errors = 0
        except (subprocess.CalledProcessError, RuntimeError) as exc:
            errors += 1
            print(f"::warning::{exc}", flush=True)
            if errors >= 5:
                raise
        time.sleep(10)


if __name__ == "__main__":
    files = sorted(OUT.iterdir(), key=lambda p: p.suffix != ".html")
    try:
        gh("release", "view", TAG, "--json", "id")
    except subprocess.CalledProcessError:
        draft = ["--draft"] if os.environ.get("GITHUB_EVENT_NAME") == "workflow_dispatch" else []
        gh("release", "create", TAG, *draft, "--verify-tag", "--title", f"Network Builder {TAG} ULTRA",
           "--generate-notes", *[str(p) for p in files if p.suffix == ".html"])
    release_id = gh("api", "--paginate", f"{API}/releases?per_page=100",
                    "--jq", f'.[] | select(.tag_name == "{TAG}") | .id').strip()
    if not release_id.isdecimal():
        sys.exit("Cannot identify a unique release")
    publish(files)
    stream()
