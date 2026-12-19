"""Regenerate responsive project thumbnails after updating a screenshot. Requires Pillow."""

import json
from pathlib import Path

from PIL import Image

WIDTHS = (480, 640, 800, 960, 1280, 1600)

root = Path(__file__).resolve().parents[1]
projects = root / "public/image/projects"
previews = projects / "previews"
previews.mkdir(exist_ok=True)
for old in previews.glob("*.webp"):
    old.unlink()
sizes = {}
for path in sorted(projects.glob("*.webp")):
    with Image.open(path) as image:
        width, height = image.size
        variants = []
        for w in WIDTHS:
            if w >= width:
                continue
            preview = image.resize((w, round(height * w / width)), Image.Resampling.LANCZOS)
            preview.save(previews / f"{path.stem}-{w}.webp", quality=80, method=6)
            variants.append(w)
        sizes[path.stem] = {"width": width, "height": height, "variants": variants}

(root / "src/assets/project-sizes.json").write_text(
    json.dumps(sizes, separators=(",", ":")) + "\n", encoding="utf-8"
)
