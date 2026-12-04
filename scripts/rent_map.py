"""Build the rent surface from the neighborhood geometry and rent snapshot in the atlas."""
import json
import re
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageChops
from scipy.ndimage import distance_transform_edt, gaussian_filter

root = Path(__file__).resolve().parents[1]
app = (root / "app.js").read_text()
rents = json.loads(re.search(r"const rents=([^;]+);", app).group(1))
boroughs = json.loads(re.search(r"const boroughRents=([^;]+);", app).group(1))
areas = json.loads((root / "data/areas.js").read_text().split("=", 1)[1].rstrip(";\n"))
values = np.sort(list(rents.values()))


def rank(value):
    return (values.searchsorted(value) + values.searchsorted(value, "right")) / (2 * len(values))


size = (1200, 1190)
indices = Image.new("I", size)
for index, (_, _, _, path, _) in enumerate(areas, 1):
    # XOR rings so polygon holes remain transparent.
    mask = Image.new("1", size)
    for ring in re.findall(r"M([^Z]+)Z", path):
        points = [tuple(map(float, pair.split(","))) for pair in ring.split("L")]
        part = Image.new("1", size)
        ImageDraw.Draw(part).polygon(points, fill=1)
        mask = ImageChops.logical_xor(mask, part)
    indices.paste(index, mask=mask)

ids = np.asarray(indices)
samples = np.full(len(areas) + 1, np.nan)
residential = np.zeros(len(samples), dtype=bool)
staten = np.zeros_like(residential)
for index, (code, _, borough, *_) in enumerate(areas, 1):
    residential[index] = int(code[-2:]) < 50
    staten[index] = borough == "Staten Island"
    if code in rents:
        samples[index] = rank(rents[code])

observed = np.isfinite(samples[ids])
# Extend to the nearest sampled neighborhood before smoothing. This avoids
# gaps in the kernel wherever StreetEasy lacks a local figure.
nearest = distance_transform_edt(~observed, return_distances=False, return_indices=True)
surface = gaussian_filter(samples[ids][tuple(nearest)], sigma=20)
surface[staten[ids]] = rank(boroughs["Staten Island"])
colors = np.array([[52,63,131],[84,139,183],[219,212,194],[237,152,119],[243,96,80]])
rgba = np.zeros((*ids.shape, 4), dtype=np.uint8)
for channel in range(3):
    rgba[:,:,channel] = np.interp(surface, np.linspace(0,1,5), colors[:,channel])
rgba[~residential[ids], :3] = [102,105,112]
rgba[:,:,3] = (ids > 0) * 255
Image.fromarray(rgba).save(root / "data/rent.webp", lossless=True)
