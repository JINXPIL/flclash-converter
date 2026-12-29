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
sdk=Path(os.environ['ANDROID_HOME']).resolve()
tools=Path(os.getenv('NB_BUILD_TOOLS',sdk/'build-tools/35.0.0')).resolve()
platform=Path(os.getenv('NB_ANDROID_JAR',sdk/'platforms/android-35/android.jar')).resolve()
exe='.exe' if os.name=='nt' else ''
java=Path(os.environ['JAVA_HOME'])/'bin'
def run(*args):
    subprocess.run([str(x) for x in args],check=True)
out=root/'build-incy'
out.mkdir()
assets=out/'assets'
assets.mkdir()
shutil.copyfile('incy-android/native.js',assets/'native.js')
html=Path('INCY_Tool.html').read_text(encoding='utf8')
html=re.sub(r'<!-- PWA -->.*?<!-- /PWA -->','',html,flags=re.S)
def change(old,new):
    global html
    if html.count(old)!=1: raise RuntimeError("INCY HTML changed: "+old)
    html=html.replace(old,new)
change('<head>',"""<head>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; worker-src blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; connect-src https:; img-src data: blob: https:; manifest-src data:; base-uri 'none'; form-action 'none'">
<script src="/native.js"></script>""")
change("const INCY_WEB_URL = '';","const INCY_WEB_URL = 'https://jinxpil.github.io/flclash-converter/INCY_Tool.html';")
change('const pageIsWeb = !IN_TAURI && /^https?:$/.test(location.protocol);','const pageIsWeb = false;')
change('if (IN_TAURI) { let p = await TAURI.invoke', 'if (window.incySave) return window.incySave(name,text);\n            if (IN_TAURI) { let p = await TAURI.invoke')
change('function openLink(url) {','window.incyFull=()=>isFullscreen; function openLink(url) {')
(assets/'index.html').write_text(html,encoding='utf8')
aapt=tools/('aapt2'+exe)
run(aapt,'compile','--dir','incy-android/res','-o',out/'res.zip')
run(aapt,'link','-I',platform,'--manifest','incy-android/AndroidManifest.xml','--version-name',version,'--version-code',code,'-A',assets,'-o',out/'base.apk',out/'res.zip')
classes=out/'classes'
classes.mkdir()
run(java/('javac'+exe),'-encoding','UTF-8','--release','8','-classpath',platform,'-d',classes,'incy-android/MainActivity.java','android/common/Mobile.java')
run(java/('java'+exe),'-cp',tools/'lib/d8.jar','com.android.tools.r8.D8','--min-api','26','--lib',platform,'--output',out,*classes.rglob('*.class'))
with zipfile.ZipFile(out/'base.apk','a') as apk: apk.write(out/'classes.dex','classes.dex',zipfile.ZIP_DEFLATED)
run(tools/('zipalign'+exe),'-f','4',out/'base.apk',out/'unsigned.apk')
print('Universal Android APK',tag,code)
