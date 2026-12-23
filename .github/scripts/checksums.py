from pathlib import Path
import json,re,sys
assets=json.loads(Path(sys.argv[1]).read_text("utf8"))["assets"]
rows={}
for asset in assets:
    name=asset["name"]
    if name=="SHA256SUMS.txt":
        continue
    digest=asset.get("digest") or ""
    if not re.fullmatch(r"sha256:[a-f0-9]{64}",digest) or any(c in name for c in "\r\n\\"):
        raise ValueError(f"Missing SHA-256 or invalid filename: {name}")
    rows[name]=digest[7:]
out=Path("release-files")
missing={p.name for p in out.iterdir()}-{"SHA256SUMS.txt"}-rows.keys()
if missing:
    raise ValueError(f"Release is missing files: {missing}")
(out/"SHA256SUMS.txt").write_text("".join(f"{rows[n]}  {n}\n" for n in sorted(rows)),encoding="utf8",newline="\n")
