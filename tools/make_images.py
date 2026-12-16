"""Generate illustrated mock product photos (SVG) for the KD Delights starter site.

These are drawings, not real photos, so the site can be built and shown
before the owner supplies their own pictures.
"""
import math
import random
import sys
from pathlib import Path

OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)

SIZE = 600


def bg(color="#FDE8EF", dots="#FFFFFF", size=SIZE):
    """Pink polka-dot paper background, like the bags in their photos."""
    parts = [f'<rect width="{size}" height="{size}" fill="{color}"/>']
    step = 60
    for row, y in enumerate(range(0, size + step, step)):
        off = step / 2 if row % 2 else 0
        for x in range(0, size + step, step):
            parts.append(f'<circle cx="{x + off}" cy="{y}" r="9" fill="{dots}" opacity="0.75"/>')
    return "".join(parts)


def blob(cx, cy, r, rng, points=14, wobble=0.07):
    pts = []
    for i in range(points):
        a = 2 * math.pi * i / points
        rr = r * (1 + rng.uniform(-wobble, wobble))
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    # smooth closed path through points (Catmull-Rom to Bezier)
    d = f"M{pts[0][0]:.1f},{pts[0][1]:.1f} "
    n = len(pts)
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f} "
    return d + "Z"


def cookie_base(cx, cy, r, base, edge, rng, texture=True):
    parts = [
        f'<ellipse cx="{cx + 10}" cy="{cy + 22}" rx="{r}" ry="{r * 0.9}" fill="#9E2A5B" opacity="0.12"/>',
        f'<path d="{blob(cx, cy, r, rng)}" fill="{edge}"/>',
        f'<path d="{blob(cx - 4, cy - 6, r * 0.9, rng)}" fill="{base}"/>',
    ]
    if texture:
        for _ in range(26):
            a, d = rng.uniform(0, 2 * math.pi), rng.uniform(0, r * 0.82)
            parts.append(
                f'<circle cx="{cx + d * math.cos(a):.1f}" cy="{cy + d * math.sin(a):.1f}" '
                f'r="{rng.uniform(3, 7):.1f}" fill="{edge}" opacity="0.35"/>'
            )
    return "".join(parts)


def scatter(cx, cy, r, rng, n, draw):
    out = []
    for _ in range(n):
        a, d = rng.uniform(0, 2 * math.pi), math.sqrt(rng.uniform(0, 1)) * r
        out.append(draw(cx + d * math.cos(a), cy + d * math.sin(a), rng))
    return "".join(out)


def drizzle(cx, cy, r, color="#FFFFFF", lines=7, width=6):
    out = []
    for i in range(lines):
        y = cy - r * 0.7 + i * (r * 1.4 / (lines - 1))
        half = math.sqrt(max(r * r * 0.72 - (y - cy) ** 2, 0))
        if half < 20:
            continue
        x0, x1 = cx - half, cx + half
        segs = 6
        d = f"M{x0:.1f},{y:.1f} "
        for s in range(1, segs + 1):
            x = x0 + (x1 - x0) * s / segs
            d += f"Q{x - (x1 - x0) / segs / 2:.1f},{y + (14 if s % 2 else -14):.1f} {x:.1f},{y:.1f} "
        out.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" opacity="0.95"/>')
    return "".join(out)


def chip(color, rmin=7, rmax=12):
    def f(x, y, rng):
        r = rng.uniform(rmin, rmax)
        return f'<path d="{blob(x, y, r, rng, 8, 0.25)}" fill="{color}"/>'
    return f


def candy(colors):
    def f(x, y, rng):
        c = rng.choice(colors)
        return (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="15" fill="{c}"/>'
                f'<ellipse cx="{x - 4:.1f}" cy="{y - 5:.1f}" rx="5" ry="3" fill="#fff" opacity="0.5"/>')
    return f


def sprinkle(colors):
    def f(x, y, rng):
        a = rng.uniform(0, 180)
        return (f'<rect x="{x - 9:.1f}" y="{y - 2.5:.1f}" width="18" height="5" rx="2.5" '
                f'fill="{rng.choice(colors)}" transform="rotate({a:.0f} {x:.1f} {y:.1f})"/>')
    return f


def oreo(x, y, rng):
    r = rng.uniform(10, 17)
    return f'<path d="{blob(x, y, r, rng, 7, 0.3)}" fill="#2B1B17"/>'


def crumble(colors):
    def f(x, y, rng):
        return f'<path d="{blob(x, y, rng.uniform(5, 10), rng, 6, 0.35)}" fill="{rng.choice(colors)}"/>'
    return f


def svg(body, label):
    label = label.replace("&", "&amp;")
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}" role="img" '
            f'aria-label="{label} (illustration)">{body}</svg>')


RAINBOW = ["#E63946", "#F4A261", "#F9C74F", "#43AA8B", "#4D96FF", "#9B5DE5", "#FF70A6"]


def single(name, label, base, edge, toppings, extra_top="", seed=1, bgc="#FDE8EF"):
    rng = random.Random(seed)
    cx = cy = SIZE / 2
    r = 205
    body = bg(bgc) + cookie_base(cx, cy, r, base, edge, rng)
    for t in toppings:
        body += t(cx, cy, r, rng)
    body += extra_top
    (OUT / f"{name}.svg").write_text(svg(body, label))


# --- Cookies ------------------------------------------------------------
single("smores-cookie", "S'mores Cookie", "#D9A066", "#B9783F",
       [lambda cx, cy, r, rng: scatter(cx, cy, r * 0.7, rng, 9, chip("#5A3220")),
        lambda cx, cy, r, rng: "".join(
            f'<path d="{blob(cx + dx, cy + dy, 52, rng, 10, 0.18)}" fill="#C47A3A"/>'
            f'<path d="{blob(cx + dx - 3, cy + dy - 4, 44, rng, 10, 0.18)}" fill="#FFF8EE"/>'
            for dx, dy in [(-55, -40), (50, -10), (-20, 55)])],
       '<rect x="270" y="245" width="78" height="62" rx="6" fill="#4A2616" transform="rotate(-12 309 276)"/>'
       '<rect x="280" y="253" width="58" height="46" rx="4" fill="#5E3220" transform="rotate(-12 309 276)"/>',
       seed=11)

single("cookie-monster", "Cookie Monster cookie", "#4F8FD8", "#3A6FB0",
       [lambda cx, cy, r, rng: drizzle(cx, cy, r)],
       '<circle cx="300" cy="290" r="46" fill="#8A5A2B"/><circle cx="296" cy="286" r="40" fill="#B07A3E"/>'
       '<circle cx="285" cy="275" r="7" fill="#4A2616"/><circle cx="310" cy="296" r="7" fill="#4A2616"/>'
       '<circle cx="290" cy="304" r="6" fill="#4A2616"/>',
       seed=12)

single("oreo-red-velvet", "Oreo Red Velvet cookie", "#A3172F", "#7E0F22",
       [lambda cx, cy, r, rng: drizzle(cx, cy, r),
        lambda cx, cy, r, rng: scatter(cx, cy, r * 0.55, rng, 8, oreo)], seed=13)

single("strawberry-crunch", "Strawberry Crunch cookie", "#F7A8BD", "#E07C98",
       [lambda cx, cy, r, rng: scatter(cx, cy, r * 0.85, rng, 70, crumble(["#F26B6B", "#F8C9A0", "#FBE3D3", "#E84A5F"])),
        lambda cx, cy, r, rng: drizzle(cx, cy, r, lines=6, width=5)], seed=14)

single("mm-cookie", "M&M Cookie", "#E2B072", "#C08A4C",
       [lambda cx, cy, r, rng: scatter(cx, cy, r * 0.8, rng, 16, candy(RAINBOW))], seed=15)

single("chocolate-cake-cookie", "Chocolate Cake cookie", "#5A2E1C", "#3E1E12",
       [lambda cx, cy, r, rng: f'<path d="{blob(cx, cy - 4, r * 0.72, rng, 16, 0.1)}" fill="#6E3A22"/>'
                               f'<path d="{blob(cx, cy - 6, r * 0.45, rng, 12, 0.12)}" fill="#7C4428"/>',
        lambda cx, cy, r, rng: scatter(cx, cy, r * 0.7, rng, 60, sprinkle(RAINBOW))], seed=16)

single("cookies-and-cream", "Cookies and Cream cookie", "#E6C08E", "#C59A62",
       [lambda cx, cy, r, rng: scatter(cx, cy, r * 0.75, rng, 10, oreo),
        lambda cx, cy, r, rng: drizzle(cx, cy, r)],
       '<rect x="250" y="265" width="110" height="60" rx="6" fill="#F3EFEA" stroke="#D8D0C6" stroke-width="3" '
       'transform="rotate(-8 305 295)"/>'
       '<line x1="287" y1="268" x2="291" y2="326" stroke="#D8D0C6" stroke-width="3" transform="rotate(-8 305 295)"/>'
       '<line x1="323" y1="266" x2="327" y2="324" stroke="#D8D0C6" stroke-width="3" transform="rotate(-8 305 295)"/>',
       seed=17)

single("triple-chocolate", "Triple Chocolate cookie", "#3B1F17", "#26130D",
       [lambda cx, cy, r, rng: scatter(cx, cy, r * 0.8, rng, 12, chip("#6B3A22", 9, 13)),
        lambda cx, cy, r, rng: scatter(cx, cy, r * 0.8, rng, 10, chip("#FFF4E0", 8, 12))], seed=18)


# --- Candied fruit -------------------------------------------------------
def strawberry(x, y, s, rot, shell, rng):
    d = (f"M{x},{y - 60 * s} C{x + 55 * s},{y - 62 * s} {x + 58 * s},{y + 5 * s} {x},{y + 70 * s} "
         f"C{x - 58 * s},{y + 5 * s} {x - 55 * s},{y - 62 * s} {x},{y - 60 * s}Z")
    seeds = "".join(
        f'<ellipse cx="{x + dx * s:.1f}" cy="{y + dy * s:.1f}" rx="{2.5 * s:.1f}" ry="{4 * s:.1f}" fill="#FFE08A" opacity="0.8"/>'
        for dx, dy in [(-20, -20), (15, -25), (0, 0), (-25, 15), (22, 10), (-8, 35), (10, 40)])
    sparkle = "".join(
        f'<circle cx="{x + rng.uniform(-30, 30) * s:.1f}" cy="{y + rng.uniform(-40, 40) * s:.1f}" r="{rng.uniform(2, 4) * s:.1f}" '
        f'fill="{rng.choice(["#fff", "#FFD166", "#06D6A0", "#118AB2"])}"/>' for _ in range(10))
    leaves = (f'<path d="M{x},{y - 58 * s} l{-30 * s},{-18 * s} l{22 * s},{2 * s} l{8 * s},{-20 * s} '
              f'l{8 * s},{20 * s} l{22 * s},{-2 * s} Z" fill="#3C9D5A"/>')
    shine = (f'<path d="M{x - 30 * s},{y - 30 * s} C{x - 38 * s},{y - 5 * s} {x - 30 * s},{y + 20 * s} {x - 15 * s},{y + 40 * s}" '
             f'stroke="#fff" stroke-width="{7 * s:.1f}" fill="none" stroke-linecap="round" opacity="0.6"/>')
    return (f'<g transform="rotate({rot} {x} {y})"><path d="{d}" fill="{shell}"/>{seeds}{sparkle}{shine}{leaves}</g>')


def candied_fruit():
    rng = random.Random(21)
    body = bg("#FBD6E5")
    body += '<ellipse cx="300" cy="470" rx="230" ry="40" fill="#9E2A5B" opacity="0.12"/>'
    body += '<ellipse cx="300" cy="455" rx="240" ry="55" fill="#FFFFFF"/>'
    body += '<ellipse cx="300" cy="448" rx="215" ry="42" fill="#FDE8EF"/>'
    for x, y, s, rot, shell in [(190, 330, 1.25, -18, "#E63962"), (310, 300, 1.35, 4, "#F0476F"),
                                (425, 335, 1.2, 20, "#D6245A"), (250, 395, 1.0, -6, "#F4A261"),
                                (370, 400, 1.0, 10, "#FFB703")]:
        body += strawberry(x, y, s, rot, shell, rng)
    (OUT / "candied-fruit.svg").write_text(svg(body, "Candied Fruit"))


candied_fruit()


# --- Hero and about -----------------------------------------------------
def hero():
    W, H = 1200, 800
    rng = random.Random(31)
    body = f'<rect width="{W}" height="{H}" fill="#F7B6C8"/>'
    for row, y in enumerate(range(0, H + 80, 80)):
        off = 40 if row % 2 else 0
        for x in range(0, W + 80, 80):
            body += f'<circle cx="{x + off}" cy="{y}" r="12" fill="#FDE8EF" opacity="0.7"/>'
    specs = [
        (330, 330, 210, "#A3172F", "#7E0F22", "drizzle"),
        (820, 300, 190, "#F7A8BD", "#E07C98", "crunch"),
        (600, 560, 220, "#E2B072", "#C08A4C", "mm"),
    ]
    for cx, cy, r, base, edge, kind in specs:
        body += cookie_base(cx, cy, r, base, edge, rng)
        if kind == "drizzle":
            body += drizzle(cx, cy, r) + scatter(cx, cy, r * 0.5, rng, 7, oreo)
        elif kind == "crunch":
            body += scatter(cx, cy, r * 0.85, rng, 60, crumble(["#F26B6B", "#F8C9A0", "#FBE3D3"])) + drizzle(cx, cy, r, lines=5, width=5)
        else:
            body += scatter(cx, cy, r * 0.8, rng, 16, candy(RAINBOW))
    (OUT / "hero.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" '
        f'aria-label="Three KD Delights cookies (illustration)">{body}</svg>')


def about():
    W, H = 800, 800
    rng = random.Random(41)
    body = bg("#FDE8EF", size=W)
    # pink bakery box with cookies peeking out
    body += '<ellipse cx="400" cy="660" rx="300" ry="40" fill="#9E2A5B" opacity="0.12"/>'
    for cx, cy, r, base, edge in [(270, 360, 130, "#3B1F17", "#26130D"), (400, 330, 140, "#4F8FD8", "#3A6FB0"),
                                  (530, 360, 130, "#D9A066", "#B9783F")]:
        body += cookie_base(cx, cy, r, base, edge, rng)
    body += '<rect x="130" y="420" width="540" height="240" rx="18" fill="#E75480"/>'
    body += '<rect x="130" y="420" width="540" height="40" rx="12" fill="#C93D6A"/>'
    body += '<circle cx="400" cy="560" r="78" fill="#FDE8EF"/>'
    body += ('<path d="M400 600 C340 560 345 515 375 512 C390 510 398 522 400 530 '
             'C402 522 410 510 425 512 C455 515 460 560 400 600Z" fill="#E75480"/>')
    (OUT / "about.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" '
        f'aria-label="A pink KD Delights box of cookies (illustration)">{body}</svg>')


def logo():
    body = ('<circle cx="100" cy="100" r="96" fill="#F7B6C8" stroke="#9E2A5B" stroke-width="4"/>'
            '<circle cx="100" cy="100" r="80" fill="none" stroke="#9E2A5B" stroke-width="1.5" stroke-dasharray="4 5"/>'
            '<text x="100" y="112" text-anchor="middle" font-family="Georgia, serif" font-size="56" '
            'font-weight="700" fill="#9E2A5B">KD</text>'
            '<text x="100" y="142" text-anchor="middle" font-family="Georgia, serif" font-size="17" '
            'font-style="italic" fill="#9E2A5B">Delights</text>'
            '<path d="M100 62 C88 52 76 58 82 68 C86 74 100 80 100 80 C100 80 114 74 118 68 '
            'C124 58 112 52 100 62Z" fill="#E75480"/>')
    (OUT / "logo.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="KD Delights logo">{body}</svg>')


hero()
about()
logo()
print("\n".join(sorted(p.name for p in OUT.iterdir())))
