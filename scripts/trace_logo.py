"""Pixel-accurate Integrasi mark. Coordinates are in _n-crop.png space (730x580),
which is jpg.crop((430, 50, 1160, 630)).
"""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "client" / "public"
CROP_BOX = (430, 50, 1160, 630)

jpg = Image.open(PUBLIC / "integrasi_logo.jpg").convert("RGB")
crop = jpg.crop(CROP_BOX)
arr = np.asarray(crop)

# Points snapped to gold-line intersections on the 2x grids.
P = {
    # --- left crystal ---
    "Lp": (320, 116),
    "La": (304, 154),
    "Lb": (334, 148),
    "Lc": (270, 220),
    "Ld": (302, 250),
    "Le": (337, 228),
    "Lf": (238, 284),
    "Lg": (284, 280),
    "Lh": (318, 266),
    "Li": (339, 292),  # left joint
    "Lj": (206, 354),
    "Lk": (254, 350),
    "Ll": (292, 334),
    "Lm": (320, 316),
    "Ln": (174, 416),
    "Lo": (224, 410),
    "Lpink": (260, 394),
    "Lq": (288, 374),
    "Lr": (310, 356),
    "Ls": (146, 474),
    "Lt": (200, 466),
    "Lu": (246, 450),
    "Lv": (280, 430),
    "Lw": (320, 436),  # lower inner horn
    "Lx": (122, 552),  # bottom
    # --- diagonal ---
    "Da": (364, 306),
    "Db": (396, 300),
    "Dc": (428, 324),
    "Dd": (376, 344),
    "De": (410, 350),
    "Df": (442, 342),
    "Dg": (398, 370),
    "Dh": (442, 364),
    # --- right crystal ---
    "Rp": (678, 72),
    "Ra": (632, 114),
    "Rb": (578, 154),
    "Rc": (528, 184),
    "Rd": (498, 198),
    "Re": (468, 208),  # shoulder
    "Rf": (658, 128),  # outer-right
    "Rg": (624, 198),
    "Rh": (588, 278),
    "Ri": (552, 368),
    "Rj": (518, 458),
    "Rk": (585, 205),
    "Rl": (548, 230),
    "Rm": (512, 250),
    "Rn": (478, 265),
    "Ro": (600, 255),
    "Rpink": (562, 284),
    "Rq": (528, 304),
    "Rr": (498, 324),
    "Rs": (468, 370),  # right inner joint
    "Rt": (575, 330),
    "Ru": (542, 354),
    "Rv": (508, 380),
    "Rw": (555, 398),
    "Rx": (522, 428),
    "Ry": (490, 458),
    "Rz": (478, 558),  # bottom
}

TRIS = [
    # left
    ("Lp", "La", "Lb"),
    ("La", "Lc", "Ld"),
    ("La", "Ld", "Lb"),
    ("Lb", "Ld", "Le"),
    ("Lc", "Lf", "Lg"),
    ("Lc", "Lg", "Ld"),
    ("Ld", "Lg", "Lh"),
    ("Ld", "Lh", "Le"),
    ("Le", "Lh", "Li"),
    ("Lf", "Lj", "Lk"),
    ("Lf", "Lk", "Lg"),
    ("Lg", "Lk", "Ll"),
    ("Lg", "Ll", "Lh"),
    ("Lh", "Ll", "Lm"),
    ("Lh", "Lm", "Li"),
    ("Lj", "Ln", "Lo"),
    ("Lj", "Lo", "Lk"),
    ("Lk", "Lo", "Lpink"),
    ("Lk", "Lpink", "Ll"),
    ("Ll", "Lpink", "Lq"),
    ("Ll", "Lq", "Lr"),
    ("Ll", "Lr", "Lm"),
    ("Lm", "Lr", "Li"),
    ("Ln", "Ls", "Lt"),
    ("Ln", "Lt", "Lo"),
    ("Lo", "Lt", "Lu"),
    ("Lo", "Lu", "Lpink"),
    ("Lpink", "Lu", "Lv"),
    ("Lpink", "Lv", "Lq"),
    ("Lq", "Lv", "Lw"),
    ("Lq", "Lw", "Lr"),
    ("Lr", "Lw", "Li"),
    ("Ls", "Lx", "Lt"),
    ("Lt", "Lx", "Lu"),
    ("Lu", "Lx", "Lv"),
    ("Lv", "Lx", "Lw"),
    # diagonal
    ("Li", "Da", "Db"),
    ("Li", "Db", "Dd"),
    ("Da", "Dc", "Db"),
    ("Db", "Dc", "De"),
    ("Db", "De", "Dd"),
    ("Dd", "De", "Dg"),
    ("Dc", "Df", "De"),
    ("De", "Df", "Dh"),
    ("De", "Dh", "Dg"),
    ("Dg", "Dh", "Rs"),
    ("Df", "Rn", "Dh"),
    ("Dh", "Rn", "Rs"),
    # right — inner-top strip peak → shoulder
    ("Rp", "Ra", "Rf"),
    ("Ra", "Rb", "Rg"),
    ("Ra", "Rg", "Rf"),
    ("Rb", "Rc", "Rh"),
    ("Rb", "Rh", "Rg"),
    ("Rc", "Rd", "Ri"),
    ("Rc", "Ri", "Rh"),
    ("Rd", "Re", "Rj"),
    ("Rd", "Rj", "Ri"),
    ("Re", "Rn", "Rm"),
    ("Re", "Rm", "Rd"),
    ("Rd", "Rm", "Rl"),
    ("Rd", "Rl", "Rc"),
    ("Rc", "Rl", "Rk"),
    ("Rc", "Rk", "Rb"),
    ("Rb", "Rk", "Ro"),
    ("Rb", "Ro", "Ra"),
    ("Ra", "Ro", "Rf"),
    ("Re", "Rs", "Rn"),
    ("Rn", "Rs", "Rr"),
    ("Rn", "Rr", "Rm"),
    ("Rm", "Rr", "Rq"),
    ("Rm", "Rq", "Rl"),
    ("Rl", "Rq", "Rpink"),
    ("Rl", "Rpink", "Rk"),
    ("Rk", "Rpink", "Ro"),
    ("Ro", "Rpink", "Rt"),
    ("Ro", "Rt", "Rg"),
    ("Rg", "Rt", "Rh"),
    ("Rh", "Rt", "Ru"),
    ("Rh", "Ru", "Ri"),
    ("Ri", "Ru", "Rw"),
    ("Ri", "Rw", "Rj"),
    ("Rpink", "Rq", "Rv"),
    ("Rpink", "Rv", "Ru"),
    ("Rpink", "Ru", "Rt"),
    ("Rq", "Rr", "Ry"),
    ("Rq", "Ry", "Rv"),
    ("Rr", "Rs", "Rz"),
    ("Rr", "Rz", "Ry"),
    ("Rv", "Ry", "Rx"),
    ("Rv", "Rx", "Rw"),
    ("Rv", "Rw", "Ru"),
    ("Ry", "Rz", "Rj"),
    ("Ry", "Rj", "Rx"),
    ("Rx", "Rj", "Rw"),
]


def inside_tri(pts, x, y):
    v0 = pts[1] - pts[0]
    v1 = pts[2] - pts[0]
    v2 = np.array([x, y], dtype=np.float32) - pts[0]
    den = v0[0] * v1[1] - v1[0] * v0[1]
    if abs(den) < 1e-6:
        return False
    a = (v2[0] * v1[1] - v1[0] * v2[1]) / den
    b = (v0[0] * v2[1] - v2[0] * v0[1]) / den
    return a >= 0 and b >= 0 and a + b <= 1


def sample(tri):
    pts = np.array([P[n] for n in tri], dtype=np.float32)
    x0, y0 = int(max(0, pts[:, 0].min())), int(max(0, pts[:, 1].min()))
    x1, y1 = int(min(arr.shape[1] - 1, pts[:, 0].max())), int(
        min(arr.shape[0] - 1, pts[:, 1].max())
    )
    pix = []
    for y in range(y0, y1 + 1, 1):
        for x in range(x0, x1 + 1, 1):
            if inside_tri(pts, x, y):
                c = arr[y, x]
                pix.append((int(c[0]) + int(c[1]) + int(c[2]), x, y, tuple(int(v) for v in c)))
    if not pix:
        cx, cy = pts.mean(axis=0).astype(int)
        c = tuple(int(v) for v in arr[min(cy, arr.shape[0] - 1), min(cx, arr.shape[1] - 1)])
        return c, (float(cx), float(cy)), (float(cx), float(cy)), c, c
    pix.sort()
    lo = pix[max(0, len(pix) // 10)]
    hi = pix[min(len(pix) - 1, len(pix) * 9 // 10)]
    return pix[len(pix) // 2][3], (hi[1], hi[2]), (lo[1], lo[2]), hi[3], lo[3]


def hex_of(c):
    return f"#{c[0]:02x}{c[1]:02x}{c[2]:02x}"


grads, polys = [], []
for i, tri in enumerate(TRIS):
    missing = [n for n in tri if n not in P]
    if missing:
        raise SystemExit(f"missing {missing} in {tri}")
    mean, hi_xy, lo_xy, hi_c, lo_c = sample(tri)
    gid = f"g{i}"
    grads.append(
        f'    <linearGradient id="{gid}" x1="{hi_xy[0]:.1f}" y1="{hi_xy[1]:.1f}" '
        f'x2="{lo_xy[0]:.1f}" y2="{lo_xy[1]:.1f}" gradientUnits="userSpaceOnUse">'
        f'<stop offset="0" stop-color="{hex_of(hi_c)}"/>'
        f'<stop offset="1" stop-color="{hex_of(lo_c)}"/>'
        f"</linearGradient>"
    )
    pts = " ".join(f"{P[n][0]},{P[n][1]}" for n in tri)
    polys.append(f'    <polygon points="{pts}" fill="url(#{gid})"/>')

# Gold wire: unique edges
edges = set()
for tri in TRIS:
    for a, b in ((0, 1), (1, 2), (2, 0)):
        pair = tuple(sorted((tri[a], tri[b])))
        edges.add(pair)
gold_lines = []
for a, b in sorted(edges):
    x1, y1 = P[a]
    x2, y2 = P[b]
    gold_lines.append(f'    <line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')

overlay = crop.copy().convert("RGBA")
draw = ImageDraw.Draw(overlay, "RGBA")
for tri in TRIS:
    draw.polygon([P[n] for n in tri], outline=(0, 255, 90, 220))
for xy in P.values():
    draw.ellipse((xy[0] - 2, xy[1] - 2, xy[0] + 2, xy[1] + 2), fill=(255, 40, 40, 255))
overlay.save(PUBLIC / "_overlay.png")

# Pixel-perfect cutout: original photo pixels, hull as alpha.
import cv2

hull = Image.new("L", crop.size, 0)
hd = ImageDraw.Draw(hull)
for tri in TRIS:
    hd.polygon([P[n] for n in tri], fill=255)
hull_np = np.array(hull)
kernel = np.ones((7, 7), np.uint8)
hull_np = cv2.dilate(hull_np, kernel, iterations=1)
hull_np = cv2.GaussianBlur(hull_np, (5, 5), 0)
cut = crop.convert("RGBA")
cut_np = np.array(cut)
cut_np[:, :, 3] = hull_np
cut = Image.fromarray(cut_np)
bbox = cut.getbbox()
cut_trim = cut.crop(bbox)
cut_trim.save(PUBLIC / "integrasi-mark.png", optimize=True)
print("mark png", cut_trim.size, "bbox", bbox)

# Wordmark contours
word_box = (250, 620, 1350, 820)
warr = np.asarray(jpg.crop(word_box))
mask = (warr.mean(axis=2) > 170).astype(np.uint8) * 255

contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
contours = sorted(contours, key=lambda c: cv2.boundingRect(c)[0])
word_paths = []
for c in contours:
    if cv2.contourArea(c) < 80:
        continue
    # keep more points for pixel-accurate letters
    eps = 0.0006 * cv2.arcLength(c, True)
    approx = cv2.approxPolyDP(c, eps, True)
    cmds = []
    for i, pt in enumerate(approx):
        x, y = int(pt[0][0]), int(pt[0][1])
        cmds.append(("M" if i == 0 else "L") + f"{x} {y}")
    cmds.append("Z")
    word_paths.append(" ".join(cmds))

defs = "\n".join(grads)
fills = "\n".join(polys)
wires = "\n".join(gold_lines)
word_g = (
    '<g transform="translate(760 250) scale(0.92)" fill="#1a1e24">\n'
    + "\n".join(f'    <path d="{d}"/>' for d in word_paths)
    + "\n  </g>"
)

mark = f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="100 50 610 530" role="img" aria-label="Integrasi">
  <title>Integrasi mark</title>
  <defs>
{defs}
  </defs>
  <g>
{fills}
  </g>
  <g fill="none" stroke="#c9a66e" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">
{wires}
  </g>
</svg>
"""
logo = f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="100 50 1760 530" role="img" aria-label="Integrasi">
  <title>Integrasi</title>
  <defs>
{defs}
  </defs>
  <g>
{fills}
  </g>
  <g fill="none" stroke="#c9a66e" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">
{wires}
  </g>
  {word_g}
</svg>
"""
(PUBLIC / "integrasi-mark.svg").write_text(mark, encoding="utf-8")
(PUBLIC / "integrasi_logo.svg").write_text(logo, encoding="utf-8")

compare = f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>logo compare</title>
<style>
  body {{ margin:0; background:#1a1d22; color:#eee; font:14px sans-serif; }}
  .row {{ display:flex; gap:24px; padding:24px; align-items:flex-start; }}
  .card {{ background:#111; padding:12px; }}
  h2 {{ margin:0 0 8px; font-size:13px; font-weight:600; }}
  .stage {{ position:relative; width:730px; height:580px; }}
  .stage img, .stage svg {{ position:absolute; left:0; top:0; width:730px; height:580px; }}
  .ghost {{ opacity:.55; mix-blend-mode:screen; }}
  .white {{ background:#fff; color:#111; }}
  .white svg {{ height:72px; width:auto; }}
</style></head><body>
<section class="row">
  <div class="card"><h2>Original crop</h2><img src="/_n-crop.png" width="730" height="580"></div>
  <div class="card"><h2>SVG</h2>
    <div class="stage">{mark.replace('<?xml version="1.0" encoding="UTF-8"?>', '')}</div>
  </div>
</section>
<section class="row">
  <div class="card"><h2>Overlay (SVG on photo)</h2>
    <div class="stage">
      <img src="/_n-crop.png" width="730" height="580">
      <div class="ghost">{mark.replace('<?xml version="1.0" encoding="UTF-8"?>', '')}</div>
    </div>
  </div>
</section>
<section class="row white">
  <div class="card white"><h2>Header lockup</h2>
    <img src="/integrasi_logo.svg" alt="Integrasi" style="height:72px;width:auto">
  </div>
</section>
</body></html>
"""
(PUBLIC / "_logo-compare.html").write_text(compare, encoding="utf-8")
print("tris", len(TRIS), "points", len(P), "word", len(word_paths))
