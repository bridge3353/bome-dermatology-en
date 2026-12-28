"""Render a BOMÉ journal cover with Pillow."""
import argparse
import os
from pathlib import Path
import re
from tempfile import NamedTemporaryFile, TemporaryDirectory

from PIL import Image, ImageDraw, ImageFont

from sync_journal import ROOT, SLUG

PUBLIC = ROOT / "public"
GENERATED = PUBLIC / "images/journal/generated"
SIZE = (1086, 1448)
STONE = "#EAE3DA"
INK = "#1A1816"
TAUPE = "#8C7261"


def font(size, bold=False):
    names = (
        ("segoeuib.ttf", "LiberationSans-Bold.ttf", "DejaVuSans-Bold.ttf")
        if bold else ("segoeui.ttf", "LiberationSans-Regular.ttf", "DejaVuSans.ttf")
    )
    windows_fonts = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
    for name in names:
        for candidate in (windows_fonts / name, name):
            try:
                return ImageFont.truetype(str(candidate), size)
            except OSError:
                continue
    return ImageFont.load_default(size=size)


def summary_lines(draw, text, face, width, limit):
    lines = []
    line = ""
    for word in text.split():
        candidate = f"{line} {word}".strip()
        if draw.textlength(candidate, font=face) <= width:
            line = candidate
        else:
            if line:
                lines.append(line)
            line = word
    if line:
        lines.append(line)
    visible = lines[:limit]
    for index, value in enumerate(visible):
        suffix = "…" if index == limit - 1 and len(lines) > limit else ""
        while draw.textlength(value + suffix, font=face) > width:
            value = value[:-1]
            suffix = "…"
        visible[index] = value.rstrip() + suffix
    return visible


def device_image(column):
    devices = PUBLIC / "images/devices"
    candidates = [column["slug"], column.get("topic"), *column.get("relatedTreatmentSlugs", [])]
    title = "-" + re.sub(r"[^a-z0-9]+", "-", column["title"].lower()).strip("-") + "-"
    candidates.extend(path.stem for path in sorted(devices.glob("*.png")) if f"-{path.stem}-" in title)
    for candidate in candidates:
        if not isinstance(candidate, str):
            continue
        slug = re.sub(r"[^a-z0-9]+", "-", candidate.lower()).strip("-")
        path = devices / f"{slug}.png"
        if slug and path.is_file():
            return path
    return None


def render_column_cover(column, output_dir=GENERATED):
    slug = column["slug"]
    if not SLUG.fullmatch(slug):
        raise ValueError(f"Invalid cover slug: {slug!r}")
    cover = Image.new("RGB", SIZE, STONE)
    # Draw the light at low resolution so interpolation softens the diagonal edges.
    light = Image.new("L", (136, 181))
    light.putdata([
        round(100 * max(0, 1 - abs(x - 0.84 * y + 38) / 31) ** 2)
        for y in range(light.height) for x in range(light.width)
    ])
    cover.paste("#FFF8EC", (0, 0), light.resize(SIZE, Image.Resampling.BICUBIC))
    draw = ImageDraw.Draw(cover)
    draw.text((86, 92), "BOME · " + column["categoryLabel"].upper(), font=font(25, True), fill=INK)
    draw.line((86, 149, 1000, 149), fill=TAUPE, width=2)

    title = font(82, True)
    title_lines = summary_lines(draw, column["title"], title, 914, 5)
    draw.multiline_text((86, 242), "\n".join(title_lines), font=title, fill=INK, spacing=7)

    path = device_image(column)
    text_width = 550 if path else 865
    if path:
        with Image.open(path) as source:
            device = source.convert("RGBA")
        device.thumbnail((300, 480), Image.Resampling.LANCZOS)
        mask = device.getchannel("A").point(lambda alpha: round(alpha * 0.72))
        cover.paste(device, (1000 - device.width, 1245 - device.height), mask)

    y = max(780, int(draw.multiline_textbbox((86, 242), "\n".join(title_lines), font=title, spacing=7)[3]) + 68)
    draw.line((86, y, 206, y), fill=TAUPE, width=3)
    y += 35
    bullets = [entry["text"] for entry in column.get("summaryHighlights", [])]
    for text in (*column.get("keyTakeaways", []), *re.split(r"(?<=[.!?])\s+", column.get("excerpt", ""))):
        if text.strip() and text not in bullets:
            bullets.append(text)
    body = font(31)
    for bullet in bullets[:3]:
        lines = summary_lines(draw, bullet, body, text_width, 3)
        draw.ellipse((88, y + 15, 96, y + 23), fill=TAUPE)
        for line in lines:
            draw.text((112, y), line, font=body, fill=INK)
            y += 42
        y += 20
    draw.line((86, 1318, 1000, 1318), fill=TAUPE, width=2)
    draw.text((86, 1345), "BOMÉ DERMATOLOGY", font=font(22, True), fill=INK)

    output_dir.mkdir(parents=True, exist_ok=True)
    output = output_dir / f"{slug}-cover.jpg"
    with NamedTemporaryFile(dir=output_dir, suffix=".jpg", delete=False) as file:
        temporary = Path(file.name)
    try:
        cover.save(temporary, quality=92, optimize=True)
        temporary.replace(output)
    finally:
        temporary.unlink(missing_ok=True)
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--test-slug", required=True)
    args = parser.parse_args()
    sample = {
        "slug": args.test_slug,
        "title": "HydraFacial MD vs. Aqua Peel",
        "categoryLabel": "Doctor's Column",
        "summaryHighlights": [
            {"text": "Both approaches use solutions to lift surface debris."},
            {"text": "The treatment steps can be adjusted to skin sensitivity."},
            {"text": "The schedule depends on skin condition and other care."},
        ],
        "topic": "hydrafacial",
    }
    with TemporaryDirectory() as directory:
        path = render_column_cover(sample, Path(directory))
        with Image.open(path) as cover:
            if cover.size != SIZE or cover.format != "JPEG":
                raise ValueError(f"Unexpected cover format or dimensions: {cover.format}, {cover.size}")
            cover.load()
    print(f"Rendered and removed temporary test cover: {path.name} ({SIZE[0]}×{SIZE[1]})")


if __name__ == "__main__":
    main()
