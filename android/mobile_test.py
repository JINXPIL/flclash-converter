"""Exercise the Android WebView controls on a fresh emulator."""
import os
from pathlib import Path
import re
import subprocess
import time
from xml.etree import ElementTree

out = Path(os.environ["RUNNER_TEMP"])

def adb(*args):
    return subprocess.check_output(["adb", *args])

def wait_for(*labels, button=True):
    for attempt in range(5):
        time.sleep(1)
        adb("shell", "uiautomator", "dump", "/sdcard/mobile.xml")
        data = adb("exec-out", "cat", "/sdcard/mobile.xml")
        (out/"mobile.xml").write_bytes(data)
        for el in ElementTree.fromstring(data).iter("node"):
            if button and el.get("clickable") != "true":
                continue
            text = el.get("text", "") + el.get("content-desc", "")
            if any(label in text for label in labels):
                return el
    raise AssertionError(labels)

def tap(el):
    x,y,r,b = map(int,re.findall(r"\d+",el.attrib["bounds"]))
    assert r>x and b>y
    adb("shell","input","tap",str((x+r)//2),str((y+b)//2))

tap(wait_for("Desktop mode","Режим ПК"))
wait_for("Exit desktop","Выйти из ПК")
adb("shell","settings","put","system","accelerometer_rotation","0")
adb("shell","settings","put","system","user_rotation","1")
time.sleep(2)
(out/"landscape.png").write_bytes(adb("exec-out","screencap","-p"))
adb("shell","settings","put","system","user_rotation","0")
time.sleep(2)
tap(wait_for("Exit desktop","Выйти из ПК"))
tap(wait_for("Update","Обновить"))
wait_for("Up to date","последняя версия","Available version","Доступна версия","Could not check","Не удалось проверить",button=False)
(out/"update.png").write_bytes(adb("exec-out","screencap","-p"))
