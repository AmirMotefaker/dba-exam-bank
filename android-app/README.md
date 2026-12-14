# اپلیکیشن اندروید — بانک سوالات آزمون DBA

اپلیکیشن اندروید بومی (WebView) با **محتوای کامل آفلاین**: کل بانک ۵۰۰۰ سوال، آزمون آنلاین، جستجو و بارگذاری سوال داخل APK باندل شده است و بدون اینترنت کار می‌کند (فقط OCR تصویر و PDF/Word برای CDN اینترنت می‌خواهد).

| مشخصه | مقدار |
|---|---|
| پکیج‌نیم | `ir.amirmotefaker.dbaexambank` |
| versionName / versionCode | 1.3.0 / 3 |
| minSdk / targetSdk | 21 (اندروید ۵) / 34 (اندروید ۱۴) |
| حجم APK | ~۱.۵ مگابایت |
| دسترسی‌ها | فقط `INTERNET` |
| امضا | `dba-exam-bank.keystore` (alias: `dbaexam`) |

## امکانات اپ

- اسپلش‌اسکرین با لوگو + آیکون Adaptive (اندروید ۸+) و legacy (اندروید ۵+)
- همگام‌سازی خودکار تم با حالت شب سیستم (اگر کاربر تمی انتخاب نکرده باشد)
- دکمه Back هوشمند (داخل مرورگر داخلی عقب می‌رود، نه خروج از اپ)
- لینک‌های بیرونی (تلگرام، گیت‌هاب، وب‌سایت، tel:) در اپ مقصد باز می‌شوند
- انتخاب فایل بومی اندروید برای بارگذاری سوال (PDF/Word/عکس/متن)
- ذخیره حالت با چرخش صفحه (`configChanges` + `saveState`)

## ساخت از صفر

پیش‌نیازها (مسیرها در `build.sh` قابل تغییر است):
- JDK 8+ (فقط `java`؛ کامپایل با ecj انجام می‌شود — نیازی به Gradle نیست)
- [build-tools 34](https://dl.google.com/android/repository/build-tools_r34-linux.zip) (aapt2, d8, apksigner, zipalign)
- [platform-34](https://dl.google.com/android/repository/platform-34-ext7_r02.zip) (android.jar)
- فایل‌های سایت در `../download/dba-exam-bank/` (خروجی `build_app.py` + `build_seo.py`)

```bash
python3 gen_icons.py        # تولید آیکون‌ها از لوگو
bash build.sh               # بیلد + امضا → download/DBA-ExamBank-v1.0.0.apk
```

مراحل بیلد: `aapt2 compile/link` → `ecj` → `d8` → `zipalign -p 4` → `apksigner sign`.

## انتشار در کافه بازار

راهنمای کامل مراحل و نکات پابلیش در سند «راهنمای انتشار در کافه بازار» و assets آماده (آیکون ۵۱۲ + اسکرین‌شات‌ها) در پوشه `bazaar-assets/` ارائه شده است. فایل APK را **به‌هیچ‌وجه** در ریپو یا عموم منتشر نکنید؛ امضای آینده نسخه‌ها باید با همین keystore انجام شود.

> ⚠️ فایل `dba-exam-bank.keystore` را گم نکنید — بدون آن امکان انتشار آپدیت در بازار (با همان امضا) وجود ندارد. رمز آن در فایل `keystore-password.txt` کنار فایل است.
