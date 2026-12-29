"""Compile an unsigned universal APK using Android SDK 35 and JDK 17+."""
from pathlib import Path
import hashlib, os, re, shutil, subprocess, sys, urllib.request, zipfile

root=Path(__file__).resolve().parents[1]
os.chdir(root)
tag=sys.argv[1]
if not re.fullmatch(r'v[0-9]{1,3}\.[0-9]{1,2}(?:\.[0-9]{1,2})?',tag):
    raise SystemExit('Expected vMAJOR.MINOR or vMAJOR.MINOR.PATCH')
version=tag[1:]
major,minor,patch=([int(x) for x in version.split('.')]+[0])[:3]
code=major*10000+minor*100+patch
if code<=0: raise SystemExit('Invalid Android versionCode')
desktop=os.environ.get('NB_DESKTOP')=='1'
sdk=Path(os.environ.get('ANDROID_HOME','.')).resolve()
tools=Path(os.getenv('NB_BUILD_TOOLS',sdk/'build-tools/35.0.0')).resolve()
platform=Path(os.getenv('NB_ANDROID_JAR',sdk/'platforms/android-35/android.jar')).resolve()
exe='.exe' if os.name=='nt' else ''
java=Path(os.environ.get('JAVA_HOME','.'))/'bin'
def run(*args):
    subprocess.run([str(x) for x in args],check=True)
out=root/'build-android'
out.mkdir()
assets=out/'assets'
assets.mkdir()
def dependency(name,url,expected):
    cached=sdk/name
    data=cached.read_bytes() if cached.is_file() else urllib.request.urlopen(url,timeout=45).read()
    if hashlib.sha256(data).hexdigest()!=expected: raise ValueError('Dependency checksum mismatch: '+name)
    (assets/name).write_bytes(data)
dependency('yaml.js','https://cdn.jsdelivr.net/npm/js-yaml@4.1.1/dist/js-yaml.min.js','0de3dec92d20eab9e0b46a5d928cd45ec025d73e348ddf458dbfb01da00cb473')
dependency('LICENSE','https://cdn.jsdelivr.net/npm/js-yaml@4.1.1/LICENSE','a07bc24468b9654ce76a547d47a2db282d07733b715db4c73a98bd63961f9550')
installer=Path('install.html').read_text(encoding='utf8')
qr=installer.split('const QR =',1)[1].split('</script>',1)[0]
(assets/'qr.js').write_text('const QR ='+qr,encoding='utf8')
shutil.copyfile('desktop/save.js' if desktop else 'android/native.js',assets/'native.js')
html=Path('index.html').read_text(encoding='utf8')
html=re.sub(r'<!-- PWA -->.*?<!-- /PWA -->','',html,flags=re.S)
html=re.sub(r'Network Builder v[0-9.]+ ULTRA','Network Builder '+tag+' ULTRA',html)
html=re.sub(r'v[0-9.]+ ULTRA</span>',tag+' ULTRA</span>',html)
html=re.sub(r'const APP_VERSION = "[^"]+";',f'const APP_VERSION = "{version}";',html)
html=re.sub(r'<script src="https://cdnjs[^"]+qrious.min.js"></script>', '<script src="/native.js"></script><script src="/qr.js"></script>',html)
html=re.sub(r'<script src="https://cdnjs[^"]+js-yaml.min.js"></script>','<script src="/yaml.js"></script>',html)
html=re.sub(r"@import url\('https://fonts[^']+'\);",'',html)
html=re.sub(r'<canvas id="qrCanvas".*?</canvas>', '<div id="qrCanvas" style="max-width:320px;margin:auto"></div>',html)
start=html.index('if (!qrInstance) {')
html=html[:start]+"document.getElementById('qrCanvas').innerHTML=QR.toSvg(proxy.rawLink,4);\n                "+html[html.index("openModal('qrModal')",start):]
html=html.replace('<head>',"""<head>
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; worker-src blob:; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src https: wss:; img-src data: blob:; frame-src 'none'; base-uri 'none'; form-action 'none'">""",1)
assert all(f'src="/{n}.js"' in html for n in ('native','qr','yaml')) and 'src="https://' not in html
if desktop:
    html=re.sub('<meta http-equiv="Content-Security-Policy"[^>]+>', '', html)
    (assets/'index.html').write_text(html,encoding='utf8')
    sys.exit(0)
(assets/'index.html').write_text(html,encoding='utf8')
aapt=tools/('aapt2'+exe)
run(aapt,'compile','--dir','android/res','-o',out/'res.zip')
run(aapt,'link','-I',platform,'--manifest','android/AndroidManifest.xml','--version-name',version,'--version-code',code,'-A',assets,'-o',out/'base.apk',out/'res.zip')
classes=out/'classes'
classes.mkdir()
run(java/('javac'+exe),'-encoding','UTF-8','--release','8','-classpath',platform,'-d',classes,'android/MainActivity.java','android/common/Mobile.java')
run(java/('java'+exe),'-cp',tools/'lib/d8.jar','com.android.tools.r8.D8','--min-api','26','--lib',platform,'--output',out,*classes.rglob('*.class'))
with zipfile.ZipFile(out/'base.apk','a') as apk: apk.write(out/'classes.dex','classes.dex',zipfile.ZIP_DEFLATED)
run(tools/('zipalign'+exe),'-f','4',out/'base.apk',out/'unsigned.apk')
print('Universal Android APK',tag,code)
