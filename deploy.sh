#!/usr/bin/env bash
# ---------------------------------------------------------------
# انتشار یک‌فرمانی بانک سوالات DBA روی GitHub Pages
# AmirMotefaker/dba-exam-bank
#
# استفاده (روی سیستم خودتان، کنار فایل index.html):
#   bash deploy.sh            ← با git محلی (اگر گیت‌هاب شما لاگین است)
#   export GITHUB_TOKEN=ghp_...
#   bash deploy.sh            ← با توکن (بدون نیاز به git؛ Pages هم خودکار فعال می‌شود)
# ---------------------------------------------------------------
set -euo pipefail

REPO="AmirMotefaker/dba-exam-bank"
REPO_URL="https://github.com/$REPO.git"

cd "$(dirname "$0")"

if [[ -n "${GITHUB_TOKEN:-}" ]]; then
  echo "==> حالت توکن: آپلود با API گیت‌هاب"
  python3 - "$REPO" "$GITHUB_TOKEN" <<'PY'
import base64, json, sys, urllib.request, urllib.error

repo, token = sys.argv[1], sys.argv[2]
headers = {
    "Authorization": f"token {token}",
    "Accept": "application/vnd.github+json",
    "User-Agent": "dba-deploy",
    "Content-Type": "application/json",
}

def api(url, data=None, method="GET"):
    req = urllib.request.Request(url, headers=headers,
                                 data=json.dumps(data).encode() if data else None,
                                 method=method)
    try:
        with urllib.request.urlopen(req) as r:
            body = r.read()
            return json.loads(body) if body else {}
    except urllib.error.HTTPError as e:
        print("ERROR:", e.code, e.read().decode()[:300])
        raise SystemExit(1)

for path in ["index.html", "README.md"]:
    content = base64.b64encode(open(path, "rb").read()).decode()
    body = {"message": f"Add {path} — بانک سوالات DBA (1058 سوال، 21 دسته)",
            "content": content}
    try:
        old = api(f"https://api.github.com/repos/{repo}/contents/{path}")
        if "sha" in old:
            body["sha"] = old["sha"]
    except SystemExit:
        raise
    except Exception:
        pass
    api(f"https://api.github.com/repos/{repo}/contents/{path}", body, "PUT")
    print("uploaded:", path)

# فعال‌سازی Pages (اگر قبلا فعال شده، خطای 409 را نادیده می‌گیریم)
try:
    api(f"https://api.github.com/repos/{repo}/pages",
        {"source": {"branch": "main", "path": "/"}}, "POST")
    print("Pages enabled (main / root)")
except SystemExit:
    raise
except Exception as e:
    print("Pages probably already enabled:", e)

PY
  echo "==> انجام شد! چند لحظه بعد این آدرس زنده است:"
  echo "    https://amirmotefaker.github.io/dba-exam-bank/"
else
  echo "==> حالت git محلی"
  git init -b main 2>/dev/null || git init
  git add index.html README.md
  git commit -m "بانک سوالات DBA — 1058 سوال در 21 دسته" || true
  git remote remove origin 2>/dev/null || true
  git remote add origin "$REPO_URL"
  git push -u origin main
  echo "==> فایل‌ها push شد."
  echo "==> حالا فقط Pages را فعال کنید (۲ کلیک):"
  echo "    https://github.com/$REPO/settings/pages"
  echo "    Branch: main  |  Folder: /(root)  →  Save"
  echo "    لینک نهایی: https://amirmotefaker.github.io/dba-exam-bank/"
fi
