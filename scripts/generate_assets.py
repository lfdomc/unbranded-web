"""Genera la imagen OG (1200x630) y los íconos con la paleta original de Unbranded.
Uso: python3 scripts/generate_assets.py <carpeta_de_fuentes_ttf>"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

FONTS = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/fonts")
OUT = Path(__file__).resolve().parent.parent / "public"
BG = (7, 9, 11)
SURFACE = (16, 31, 32)
INK = (245, 245, 245)
MUTED = (167, 181, 180)
MINT = (125, 226, 210)
DARK = (16, 18, 22)

def font(name, size): return ImageFont.truetype(str(FONTS / name), size)

def glow(size, center, radius, color, alpha=150):
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    x, y = center
    ImageDraw.Draw(layer).ellipse((x - radius, y - radius, x + radius, y + radius), fill=color + (alpha,))
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.45))

def megaphone(d, ox, oy, k, ink, acc, w):
    P = lambda pts: [(ox + x * k, oy + y * k) for x, y in pts]
    d.line(P([(96, 168), (262, 96), (262, 304), (96, 232), (96, 168)]), fill=ink, width=w, joint="curve")
    d.rounded_rectangle([ox + 64 * k, oy + 164 * k, ox + 96 * k, oy + 236 * k], radius=8 * k, outline=ink, width=w)
    d.line(P([(150, 244), (136, 316), (172, 316), (182, 256)]), fill=ink, width=w, joint="curve")
    d.arc([ox + 240 * k, oy + 96 * k, ox + 290 * k, oy + 304 * k], -90, 90, fill=ink, width=w)
    for r in (60, 100):
        d.arc([ox + (262 - r) * k, oy + (200 - r) * k, ox + (262 + r) * k, oy + (200 + r) * k], -38, 38, fill=acc, width=int(w * 1.6))

def og_image():
    W, H = 1200, 630
    img = Image.new("RGBA", (W, H), BG + (255,))
    img = Image.alpha_composite(img, glow((W, H), (980, 140), 380, (15, 74, 70)))
    img = Image.alpha_composite(img, glow((W, H), (120, 640), 340, (18, 48, 73)))
    d = ImageDraw.Draw(img)
    d.rectangle((660, 0, W, H), fill=SURFACE + (255,))
    megaphone(d, 690, 90, 1.25, INK, MINT, 5)
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).text((56, 110), "Unbranded", font=font("bodoni.ttf", 140), fill=255)
    left = Image.new("L", (W, H), 0); ImageDraw.Draw(left).rectangle((0, 0, 659, H), fill=255)
    img.paste(INK + (255,), (0, 0), ImageChops.multiply(mask, left))
    img.paste(MINT + (255,), (0, 0), ImageChops.subtract(mask, left))
    d.text((62, 285), "MEDIA & MARKETING", font=font("archivo.ttf", 34), fill=MUTED)
    d.text((56, 375), "Unmatched.", font=font("bodoni-it.ttf", 100), fill=MINT)
    d.text((62, 560), "Estrategia y creatividad en Costa Rica", font=font("archivo.ttf", 26), fill=MUTED)
    out = OUT / "og-image.jpg"
    img.convert("RGB").save(out, "JPEG", quality=88, optimize=True, progressive=True)
    print(out)

def icons():
    for size, name in [(192, "icon-192.png"), (512, "icon-512.png"), (180, "apple-touch-icon.png"), (48, "favicon-48.png")]:
        img = Image.new("RGB", (size, size), BG)
        d = ImageDraw.Draw(img)
        f = font("bodoni.ttf", int(size * 0.78))
        bbox = d.textbbox((0, 0), "U", font=f)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        d.text(((size - tw) / 2 - bbox[0] - size * 0.05, (size - th) / 2 - bbox[1]), "U", font=f, fill=INK)
        d.rectangle((size * 0.74, size * 0.22, size * 0.79, size * 0.78), fill=MINT)
        img.save(OUT / name)
        print(OUT / name)
    (OUT / "favicon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        '<rect width="64" height="64" rx="12" fill="#07090B"/>'
        '<text x="27" y="48" text-anchor="middle" font-family="Didot, Bodoni 72, serif" font-size="44" fill="#F5F5F5">U</text>'
        '<rect x="47" y="14" width="4" height="36" fill="#7DE2D2"/></svg>'
    )

if __name__ == "__main__":
    og_image()
    icons()
