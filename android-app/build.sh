#!/bin/bash
# بیلد کامل APK بانک سوالات DBA — aapt2 → ecj → d8 → zipalign → apksigner
set -e

ROOT=/home/z/my-project/scripts/android-tools
BT=$ROOT/android-14
AJ=$ROOT/android-34/android.jar
APP=/home/z/my-project/scripts/android-app
OUT=/home/z/my-project/download
KS=$OUT/dba-exam-bank.keystore
VER_NAME=1.0.0
VER_CODE=1

KS_PASS=$(cat "$OUT/keystore-password.txt" 2>/dev/null || openssl rand -base64 18 | tr -d '/+=')
echo -n "$KS_PASS" > "$OUT/keystore-password.txt"

echo "== 1) آماده‌سازی assets/www از خروجی سایت =="
WWW=$APP/assets/www
rm -rf "$WWW"; mkdir -p "$WWW"
cp -r /home/z/my-project/download/dba-exam-bank/. "$WWW"/
rm -f "$WWW"/README.md "$WWW"/robots.txt "$WWW"/sitemap.xml "$WWW"/llms.txt \
      "$WWW"/llms-full.txt "$WWW"/404.html "$WWW"/og-image.png "$WWW"/deploy.sh
du -sh "$WWW"

echo "== 2) کامپایل منابع =="
rm -rf "$APP/build"; mkdir -p "$APP/build"
"$BT/aapt2" compile --dir "$APP/res" -o "$APP/build/res.zip"
"$BT/aapt2" link -o "$APP/build/base.apk" -I "$AJ" \
  --manifest "$APP/AndroidManifest.xml" \
  --min-sdk-version 21 --target-sdk-version 34 \
  --version-code $VER_CODE --version-name "$VER_NAME" \
  -A "$APP/assets" --auto-add-overlay \
  "$APP/build/res.zip"

echo "== 3) کامپایل جاوا (ecj) =="
mkdir -p "$APP/build/classes"
java -jar "$ROOT/ecj.jar" -source 8 -target 8 -nowarn -g \
  -cp "$AJ" -d "$APP/build/classes" \
  $(find "$APP/java" -name '*.java')

echo "== 4) dex (d8) =="
"$BT/d8" --release --lib "$AJ" --min-api 21 \
  --output "$APP/build" $(find "$APP/build/classes" -name '*.class')

echo "== 5) افزودن dex به APK =="
cd "$APP/build"
zip -q base.apk classes.dex

echo "== 6) zipalign =="
"$BT/zipalign" -p -f 4 base.apk aligned.apk

echo "== 7) keystore + امضا =="
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias dbaexam \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KS_PASS" -keypass "$KS_PASS" \
    -dname "CN=Amir Motefaker, OU=DBA Exam Bank, O=AmirMotefaker, L=Tehran, C=IR"
  echo "keystore ساخته شد"
fi
"$BT/apksigner" sign --ks "$KS" --ks-key-alias dbaexam \
  --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
  --out "$OUT/DBA-ExamBank-v$VER_NAME.apk" aligned.apk

echo "== 8) verify =="
"$BT/apksigner" verify "$OUT/DBA-ExamBank-v$VER_NAME.apk" && echo "SIGNATURE OK"
ls -la "$OUT/DBA-ExamBank-v$VER_NAME.apk"
echo "BUILD COMPLETE"
