# -*- coding: utf-8 -*-
"""تولید آیکون‌های اندروید (legacy + adaptive foreground) + آیکون ۵۱۲ کافه بازار + اسپلش"""
import os
from PIL import Image, ImageDraw, ImageFont
import numpy as np

APP = "/home/z/my-project/scripts/android-app"
RES = os.path.join(APP, "res")
C1, C2 = (99, 102, 241), (139, 92, 246)  # #6366f1 -> #8b5cf6


def gradient_bg(w, h):
    xs = np.linspace(0, 1, w)[None, :]
    ys = np.linspace(0, 1, h)[:, None]
    t = np.clip((xs + ys) / 2.0, 0, 1)
    r = (C1[0] + (C2[0] - C1[0]) * t)
    g = (C1[1] + (C2[1] - C1[1]) * t)
    b = (C1[2] + (C2[2] - C1[2]) * t)
    return Image.fromarray(np.stack([r, g, b], axis=-1).astype(np.uint8), "RGB")


def draw_logo(img, scale=1.0):
    """لوگو: کلاه فارغ‌التحصیلی + کتاب + متن DBA — سفید روی گرادیان"""
    S = img.size[0]
    d = ImageDraw.Draw(img)
    u = S * scale  # واحد مقیاس
    cx = S / 2

    def P(px, py):
        # مختصات نسبت به مرکز و اندازه (درجه) — حول مرکز لوگو
        return (cx + px * u, S * 0.44 + py * u)

    # کلاه (لوزی بالا)
    d.polygon([P(-0.34, -0.16), P(0, -0.30), P(0.34, -0.16), P(0, -0.02)], fill=(255, 255, 255, 255))
    # نوک کلاه (دایره کوچک راست)
    d.ellipse([P(0.30, -0.19), P(0.37, -0.12)], fill=(255, 255, 255, 255))
    # نوار/کتاب زیر کلاه (قوس)
    d.arc([P(-0.26, -0.08), P(0.26, 0.20)], start=15, end=165, fill=(255, 255, 255, 235), width=int(u * 0.075))
    # متن DBA
    try:
        f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", int(u * 0.30))
    except Exception:
        f = ImageFont.load_default()
    bbox = d.textbbox((0, 0), "DBA", font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text((cx - tw / 2 - bbox[0], S * 0.44 + 0.26 * u), "DBA", font=f, fill=(255, 255, 255, 255))
    return img


def legacy_icon(size, out):
    img = gradient_bg(size, size).convert("RGBA")
    draw_logo(img, scale=size / 96.0 * 1.35)
    # گوشه گرد
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=255)
    rgba = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    rgba.paste(img, (0, 0), mask)
    rgba.save(out)


def adaptive_fg(size, out):
    """foreground با ۱۰۸dp گرید — لوگو در ۶۶٪ مرکزی (سپر ناحیه امن)"""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw_logo(img, scale=size / 108.0 * 1.0)
    img.save(out)


os.makedirs(APP, exist_ok=True)
DENS = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
for dens, mul in DENS.items():
    dd = os.path.join(RES, f"mipmap-{dens}")
    os.makedirs(dd, exist_ok=True)
    legacy_icon(int(48 * mul), os.path.join(dd, "ic_launcher.png"))
    legacy_icon(int(48 * mul), os.path.join(dd, "ic_launcher_round.png"))
    adaptive_fg(int(108 * mul), os.path.join(dd, "ic_launcher_foreground.png"))
    print(dens, "ok")

# اسپلش (۵۱۲ روی شفاف — در لایه‌لیست وسط قرار می‌گیرد)
splash = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
grad = gradient_bg(512, 512).convert("RGBA")
mask = Image.new("L", (512, 512), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, 511, 511], radius=112, fill=255)
splash.paste(grad, (0, 0), mask)
draw_logo(splash, scale=512 / 96.0 * 1.35)
sd = os.path.join(RES, "mipmap-xxxhdpi")
splash.save(os.path.join(sd, "splash_logo.png"))

# آیکون ۵۱۲ برای صفحه بازار (PNG 1:1)
out512 = "/home/z/my-project/download/bazaar-assets"
os.makedirs(out512, exist_ok=True)
icon512 = gradient_bg(512, 512).convert("RGBA")
draw_logo(icon512, scale=512 / 96.0 * 1.35)
icon512.convert("RGB").save(os.path.join(out512, "icon-512.png"))
print("icon-512 + splash ok")
