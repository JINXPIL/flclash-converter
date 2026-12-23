"""Prepare the self-hosted web pages. Leave the GitHub Pages originals intact."""
import hashlib
from pathlib import Path
import re
import shutil

site = Path("site")
site.mkdir()

def sub(text, pattern, replacement):
    result, count = re.subn(pattern, replacement, text, flags=re.S)
    if count != 1:
        raise ValueError(f"Expected one match for {pattern}, got {count}")
    return result

def write(name, data):
    (site / name).write_text(data, encoding="utf-8", newline="\n")

for file, digest in {
    "yaml.js": "0de3dec92d20eab9e0b46a5d928cd45ec025d73e348ddf458dbfb01da00cb473",
    "js-yaml.LICENSE": "a07bc24468b9654ce76a547d47a2db282d07733b715db4c73a98bd63961f9550",
}.items():
    data = (Path("docker") / file).read_bytes().replace(b"\r\n", b"\n")
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError(file)
    (site / file).write_bytes(data)

install = Path("install.html").read_text("utf8")
qr = "const QR =" + install.split("const QR =", 1)[1].split("</script>", 1)[0]
write("qr.js", qr)
install = sub(install, "connect-src https://raw.githubusercontent.com https://cdn.jsdelivr.net;", "connect-src 'self';")
install = sub(install, r"const fileUrl = .*?const sourcesFor = file => .*?;", """
        const fileUrl = file => new URL(file, location.href).href;
        const SOURCE_NAMES = ['local'];
        const sourcesFor = file => [fileUrl(file)];""")
write("install.html", install)
html = Path("index.html").read_text("utf8")
html = sub(html, r'https://cdnjs[^"]+qrious.min.js', './qr.js')
html = sub(html, r'https://cdnjs[^"]+js-yaml.min.js', './yaml.js')
html = sub(html, r"@import url\('https://fonts[^']+'\);", "")
html = sub(html, r'<canvas id="qrCanvas".*?</canvas>', '<div id="qrCanvas" style="max-width:320px;margin:auto"></div>')
html = sub(html, r"if \(!qrInstance\) \{.*?qrInstance.value = proxy.rawLink;",
           "document.getElementById('qrCanvas').innerHTML=QR.toSvg(proxy.rawLink,4);")
write("index.html", html)
shutil.copyfile("INCY_Tool.html", site/"INCY_Tool.html")
worker = Path("sw.js").read_text("utf8")
worker = sub(worker, r"const libs = .*?;", "const libs = ['qr.js','yaml.js'].map(p=>new URL(p,base).href);")
worker = sub(worker, r"const cacheName = prefix \+ '([^']+)';", r"const cacheName = prefix + 'docker-\1';")
write("sw.js", worker)
