"""Run against the loopback-only Compose service."""
import json
from urllib.request import urlopen
from urllib.error import HTTPError

def get(path, mime=None):
    with urlopen("http://127.0.0.1:8080/" + path, timeout=5) as r:
        if mime:
            assert r.headers.get_content_type() == mime, path
        data = r.read()
        assert data, path
        return data

assert get("healthz").strip() == b"ok"
assert get("") == get("index.html", "text/html")
assert b"Network Builder" in get("")
assert b"INCY" in get("INCY_Tool.html")
assert b"connect-src 'self'" in get("install.html?lang=ru")
for js in ("qr.js", "yaml.js", "sw.js"):
    get(js, "application/javascript")
for slug in ("network", "incy"):
    manifest = json.loads(get("pwa/" + slug + ".webmanifest", "application/manifest+json"))
    for icon in manifest["icons"]:
        get("pwa/" + icon["src"], "image/png")
for app in ("INCY", "HAPP"):
    get(f"{app}/{app}_INSTALL.DEEPLINK")
    json.loads(get(f"{app}/DEFAULT.json"))
for path in (".git/config", ".env", "Dockerfile", "docker/web.py", "unknown"):
    try:
        get(path)
    except HTTPError as error:
        assert error.code == 404
    else:
        raise AssertionError(path)
print("Container HTTP checks passed")
