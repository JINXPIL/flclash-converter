#!/usr/bin/env bash
set -euo pipefail
adb shell input keyevent 82
adb install "$RUNNER_TEMP/test.apk"
adb shell am start -W -n "$APP_PACKAGE/.MainActivity"
for i in {1..12}; do
  sleep 2
  adb exec-out screencap -p > "$RUNNER_TEMP/preview.png"
  adb shell uiautomator dump /sdcard/screen.xml || continue
  adb exec-out cat /sdcard/screen.xml > "$RUNNER_TEMP/screen.xml"
  if grep -Fq "$APP_TITLE" "$RUNNER_TEMP/screen.xml" && grep -q 'android.webkit.WebView' "$RUNNER_TEMP/screen.xml"; then
    python3 android/mobile_test.py
    exit 0
  fi
done
adb logcat -d -b crash
adb logcat -d -s chromium | tail -40
head -c 900 "$RUNNER_TEMP/screen.xml"
exit 1
