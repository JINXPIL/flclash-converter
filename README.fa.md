[Русский](./README.md) · [English](./README.en.md) · [Español](./README.es.md) · [简体中文](./README.zh.md) · [繁體中文](./README.zh-TW.md) · **فارسی**

# Network Builder & INCY Tool

**[دانلود برنامه‌ها](https://github.com/JINXPIL/flclash-converter/releases/latest)** · [پروفایل‌ها](https://jinxpil.github.io/flclash-converter/install.html?lang=fa) · [گزارش اشکال](https://github.com/JINXPIL/flclash-converter/issues/new)

| باز کردن در مرورگر | کاربرد |
| --- | --- |
| **[Network Builder ↗](https://jinxpil.github.io/flclash-converter/)** | پیوندها یا فایل‌ها را ترکیب کنید، فهرست گره‌ها را بررسی کنید و برای FlClash خروجی YAML یا برای Xray خروجی JSON بگیرید. |
| **[INCY Tool ↗](https://jinxpil.github.io/flclash-converter/INCY_Tool.html)** | پروفایل INCY یا HAPP را باز کنید، JSON را ویرایش کنید و نتیجه را به صورت فایل یا پیوند ذخیره کنید. |

**Network Builder · قالب‌های ورودی** · TXT, Base64, HTML, YAML (Clash), JSON (Xray)

## ‏ویرایش فایل

1. ‏در هر دو برنامه از مسیر **زبانه‌ها** ← **باز کردن** یک فایل JSON، YAML یا متنی انتخاب کنید. اگر متن در ویرایشگر اصلی است، با **از ویرایشگر** یک نسخه از آن را در زبانه‌ای تازه باز کنید.
2. ‏پس از ویرایش، **بررسی** را بزنید. در تلفن همراه، فرمان‌های بیشتر در منوی **☰** قرار دارند.
3. ‏**ذخیره با نام** فایل جداگانه‌ای دانلود می‌کند. با انتخاب **اعمال** و تأیید شما، محتوای زبانهٔ فعال جای متن ویرایشگر اصلی را می‌گیرد.

`Ctrl+F` یافتن و جایگزینی · `Ctrl+G` رفتن به خط · `Ctrl+Enter` بررسی

برای مقایسهٔ تغییرات یا بازیابی نسخهٔ قبلی، تاریخچهٔ نسخه‌ها را کنار دکمهٔ زبانه‌ها باز کنید.

‏**تنظیمات ویرایشگر** · با **Aa** اندازهٔ متن و با **⚙** نوار ابزار و پشتیبان‌گیری را تنظیم کنید. در منوی پوسته‌ها می‌توانید AMOLED یا Frutiger Aero را انتخاب کنید.

## ‏انتخاب فایل دانلود

‏در بخش [Assets](https://github.com/JINXPIL/flclash-converter/releases/latest) نام برنامه و پلتفرم را پیدا کنید. مثلاً نام فایل نسخهٔ قابل حمل INCY Tool برای ویندوز x64 با `INCY-Tool-` شروع و به `-Windows-x64.exe` ختم می‌شود.

| سیستم | فایل |
| --- | --- |
| Android 8+ | `.apk` · برای هر برنامه یک APK |
| Windows · x64, ARM64, x86 | `.msi` (نصاب) · `.exe` (قابل حمل) |
| Linux · x64, ARM64 | `.deb` · `.AppImage` (فقط x64) |
| macOS · Intel | `-macOS-x64.dmg` |
| macOS · Apple Silicon | `-macOS-arm64.dmg` |

‏**مرورگر / PWA** · برای اولین اجرا به اینترنت وصل شوید. اگر مرورگر پشتیبانی می‌کند، از منو گزینهٔ نصب برنامه یا افزودن به صفحهٔ اصلی را انتخاب کنید.

**[Docker](./docker/README.md) · AMD64 / ARM64**

‏در پوشهٔ پروژه اجرا کنید `docker compose up -d --build --wait` ← [localhost:8080](http://localhost:8080/)

## ‏به‌روزرسانی و داده‌ها

‏**پیش از به‌روزرسانی** سندهای مهم را در فایل ذخیره کنید. نسخهٔ جدید را روی نسخهٔ قبلی نصب کنید. حذف برنامه یا پاک کردن داده‌های سایت ممکن است پیش‌نویس‌ها و تاریخچهٔ محلی را حذف کند.

‏**بسته هنوز منتشر نشده است؟** فایل‌ها به‌تدریج پس از پایان ساخت اضافه می‌شوند. در [صفحهٔ انتشار](https://github.com/JINXPIL/flclash-converter/releases/latest) سیستم، معماری و پسوند را بررسی کنید. اگر فایل مورد نظر موجود نیست، [وضعیت ساخت](https://github.com/JINXPIL/flclash-converter/actions/workflows/release.yml) را ببینید و بعداً دوباره تلاش کنید.

‏**حریم خصوصی.** مرورگر متن را روی دستگاه پردازش می‌کند. بررسی به‌روزرسانی به GitHub و دانلود و آزمایش گره‌ها به سرورهای مربوط متصل می‌شود. برای تشخیص کشور، نشانی گره به GeoJS فرستاده می‌شود. کلیدها، پیوندهای خصوصی و کدهای QR را از گزارش اشکال حذف کنید.

---

[JINXPIL](https://github.com/JINXPIL) · [تاریخچهٔ نسخه‌ها](https://github.com/JINXPIL/flclash-converter/releases) · [راهنمای انتشار](./RELEASING.md)
