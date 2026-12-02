"""Generate uniform, brand-consistent placeholder cover images for project cards.

Not real screenshots - abstract line-art covers sharing one visual system
(dark surface gradient, faint grid, accent/signal palette from globals.css)
so the 9 project cards read as one cohesive set instead of mismatched photos.
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1600, 900
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images")

BG = (5, 7, 10)
SURFACE = (13, 17, 23)
SURFACE_2 = (19, 26, 36)
BORDER = (31, 39, 51)
BORDER_STRONG = (43, 54, 68)
ACCENT = (46, 107, 255)
ACCENT_DIM = (27, 58, 140)
SIGNAL = (91, 157, 255)
SIGNAL_DIM = (35, 64, 122)
TEXT_DIM = (154, 165, 177)

FONT_MONO = next(
    (p for p in [
        r"C:\Windows\Fonts\consola.ttf",
        "/usr/share/fonts/truetype/noto/NotoSansMono-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
    ] if os.path.exists(p)),
    None,
)
FONT_BOLD = next(
    (p for p in [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ] if os.path.exists(p)),
    None,
)

# Cover art is displayed with object-cover in containers as narrow as
# aspect-[4/3] (Work.tsx) while the source is 16:9 - that crops up to ~200px
# off each side. Keep all text/motif inside this horizontal safe zone so
# nothing gets clipped regardless of which container renders it.
SAFE_MARGIN = 210


def base_canvas():
    img = Image.new("RGB", (W, H), SURFACE)
    top = SURFACE_2
    bottom = BG
    for y in range(H):
        t = y / H
        r = int(top[0] + (bottom[0] - top[0]) * t)
        g = int(top[1] + (bottom[1] - top[1]) * t)
        b = int(top[2] + (bottom[2] - top[2]) * t)
        ImageDraw.Draw(img).line([(0, y), (W, y)], fill=(r, g, b))
    return img


def draw_grid(draw, step=64):
    for x in range(0, W, step):
        draw.line([(x, 0), (x, H)], fill=BORDER, width=1)
    for y in range(0, H, step):
        draw.line([(0, y), (W, y)], fill=BORDER, width=1)


def draw_frame(draw):
    draw.rectangle([0, 0, W - 1, H - 1], outline=BORDER_STRONG, width=2)


def draw_kicker(draw, label):
    font = ImageFont.truetype(FONT_MONO, 26) if FONT_MONO else ImageFont.load_default()
    pad_x, pad_y = 18, 10
    bbox = draw.textbbox((0, 0), label, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x0, y0 = SAFE_MARGIN, 48
    draw.rectangle([x0, y0, x0 + tw + pad_x * 2, y0 + th + pad_y * 2], outline=BORDER_STRONG, width=2)
    draw.text((x0 + pad_x, y0 + pad_y - bbox[1]), label, font=font, fill=SIGNAL)


def draw_title(draw, title):
    font = ImageFont.truetype(FONT_BOLD, 56) if FONT_BOLD else ImageFont.load_default()
    draw.text((SAFE_MARGIN, H - 130), title, font=font, fill=(245, 247, 250))


def node_web(draw, cx, cy, r, n=7, color=ACCENT, seed=0):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n + seed
        rr = r * (0.55 + 0.45 * ((i * 37) % 5) / 4)
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    for i, p in enumerate(pts):
        for q in pts[i + 1:]:
            if math.hypot(p[0] - q[0], p[1] - q[1]) < r * 1.1:
                draw.line([p, q], fill=BORDER_STRONG, width=2)
    for p in pts:
        draw.ellipse([p[0] - 7, p[1] - 7, p[0] + 7, p[1] + 7], fill=color)
    draw.ellipse([cx - 10, cy - 10, cx + 10, cy + 10], fill=SIGNAL)


def draw_network(draw):
    node_web(draw, W * 0.66, H * 0.48, 190, n=9, color=ACCENT, seed=0.3)


def draw_shield(draw):
    cx, cy = W * 0.66, H * 0.46
    s = 190
    pts = [
        (cx, cy - s), (cx + s * 0.75, cy - s * 0.55), (cx + s * 0.75, cy + s * 0.25),
        (cx, cy + s * 1.05), (cx - s * 0.75, cy + s * 0.25), (cx - s * 0.75, cy - s * 0.55),
    ]
    draw.polygon(pts, outline=ACCENT, width=4)
    draw.line([(cx - s * 0.35, cy), (cx - s * 0.08, cy + s * 0.3), (cx + s * 0.4, cy - s * 0.35)],
               fill=SIGNAL, width=8, joint="curve")


def draw_rfid(draw):
    cx, cy = W * 0.66, H * 0.5
    for i, rad in enumerate([60, 110, 160]):
        bbox = [cx - rad, cy - rad, cx + rad, cy + rad]
        color = SIGNAL if i % 2 == 0 else ACCENT
        draw.arc(bbox, start=200, end=340, fill=color, width=6)
    draw.rectangle([cx - 24, cy - 14, cx + 24, cy + 14], outline=ACCENT, width=4)


def draw_grid_boxes(draw):
    cx0, cy0 = W * 0.50, H * 0.28
    bw, bh, gap = 85, 65, 20
    for row in range(4):
        for col in range(4):
            x = cx0 + col * (bw + gap)
            y = cy0 + row * (bh + gap)
            color = ACCENT if (row + col) % 5 == 0 else BORDER_STRONG
            draw.rectangle([x, y, x + bw, y + bh], outline=color, width=3)


def draw_chart(draw):
    cx, cy = W * 0.48, H * 0.62
    pts = [(cx, cy), (cx + 80, cy - 55), (cx + 160, cy - 25), (cx + 240, cy - 125),
           (cx + 320, cy - 80), (cx + 400, cy - 180)]
    draw.line(pts, fill=SIGNAL, width=6, joint="curve")
    for p in pts:
        draw.ellipse([p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 6], fill=ACCENT)
    for x in range(int(cx), int(cx) + 420, 60):
        draw.line([(x, cy + 40), (x, cy + 40 + 10)], fill=BORDER_STRONG, width=2)


def draw_brain_web(draw):
    node_web(draw, W * 0.66, H * 0.46, 190, n=11, color=SIGNAL, seed=1.1)


def draw_droplet_stack(draw):
    cx, cy = W * 0.66, H * 0.42
    s = 115
    draw.polygon([(cx, cy - s), (cx - s * 0.8, cy + s * 0.6), (cx + s * 0.8, cy + s * 0.6)],
                 outline=ACCENT, width=5)
    draw.ellipse([cx - s * 0.8, cy + s * 0.2, cx + s * 0.8, cy + s * 1.0], outline=ACCENT, width=5)
    for i, rad in enumerate([150, 190]):
        bbox = [cx - rad, cy - rad + 40, cx + rad, cy + rad + 40]
        draw.arc(bbox, start=210, end=330, fill=SIGNAL_DIM, width=4)


def make_cover(filename, kicker, title, motif_fn):
    img = base_canvas()
    draw = ImageDraw.Draw(img)
    draw_grid(draw)
    motif_fn(draw)
    draw_frame(draw)
    draw_kicker(draw, kicker)
    draw_title(draw, title)
    img = img.filter(ImageFilter.SMOOTH_MORE)
    path = os.path.join(OUT_DIR, filename)
    img.save(path, "PNG")
    print("wrote", path, img.size)


def draw_ndr_edr(draw):
    cx, cy = W * 0.66, H * 0.46
    s = 165
    # Outer network ring + endpoint nodes
    for rad in [s * 1.15, s * 1.45]:
        draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], outline=BORDER_STRONG, width=2)
    for i in range(6):
        a = 2 * math.pi * i / 6 + 0.25
        nx, ny = cx + s * 1.3 * math.cos(a), cy + s * 1.3 * math.sin(a)
        draw.line([(cx, cy), (nx, ny)], fill=SIGNAL_DIM, width=2)
        draw.ellipse([nx - 8, ny - 8, nx + 8, ny + 8], fill=SIGNAL)
    # Central shield
    pts = [
        (cx, cy - s * 0.78), (cx + s * 0.6, cy - s * 0.42), (cx + s * 0.6, cy + s * 0.2),
        (cx, cy + s * 0.85), (cx - s * 0.6, cy + s * 0.2), (cx - s * 0.6, cy - s * 0.42),
    ]
    draw.polygon(pts, fill=SURFACE, outline=ACCENT, width=5)
    draw.line([(cx - s * 0.26, cy + 4), (cx - s * 0.05, cy + s * 0.24), (cx + s * 0.3, cy - s * 0.22)],
              fill=SIGNAL, width=7, joint="curve")


def draw_ai_assistant(draw):
    cx, cy = W * 0.66, H * 0.46
    node_web(draw, cx, cy, 200, n=10, color=ACCENT, seed=0.6)
    # Multimodal concentric pulse rings around Hermes core
    for rad, col in [(42, SIGNAL), (82, ACCENT_DIM)]:
        draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], outline=col, width=3)


COVERS = [
    ("work-network-hospital.png", "ENTERPRISE NETWORK", "Network Hospital", draw_network),
    ("work-ngfw-hospital.png", "CYBERSECURITY", "NGFW Hospital", draw_shield),
    ("work-ndr-endpoint-security.png", "CYBERSECURITY", "NDR & Endpoint Security", draw_ndr_edr),
    ("work-rfid-asset-tracking.png", "RFID & VISIBILITY", "RFID Asset Tracking", draw_rfid),
    ("work-eas-gate-rfid.png", "RFID & VISIBILITY", "EAS Gate RFID", draw_rfid),
    ("work-rfid-linen-visibility.png", "RFID & VISIBILITY", "RFID Linen Visibility", draw_rfid),
    ("work-laut-jaya.png", "SOFTWARE & SYSTEMS", "Laut Jaya", draw_droplet_stack),
    ("work-rfid-warehouse.png", "RFID & VISIBILITY", "RFID for Warehouse", draw_grid_boxes),
    ("work-ai-personal-assistant.png", "AI AGENT & SYSTEMS", "AI Personal Assistant", draw_ai_assistant),
]

if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    for fname, kicker, title, fn in COVERS:
        make_cover(fname, kicker, title, fn)
