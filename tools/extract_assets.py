#!/usr/bin/env python3
"""Estrae le sprite dalle sheet fornite da Francesco e prepara lo sfondo.

Ogni personaggio e' una componente connessa del canale alfa: niente
frammenti dei vicini. Per ogni frame calcoliamo l'ancora ai piedi
(centro dell'ombra/scarpe nelle righe basse), cosi' pugni e calci si
allungano senza far scivolare il corpo.
Ordine personaggi: sciascillo, Bass, Zechs.
"""
import json
import pathlib

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = pathlib.Path(__file__).parent.parent
MEDIA = pathlib.Path.home() / "workspace/user/media_library/image"
SHEETS = {
    "sciascillo": MEDIA / "image-e3867b65.png",
    "bass": MEDIA / "image-40f20c26.png",
    "zechs": MEDIA / "image-0c9f4e0d.png",
    "momo": MEDIA / "image-ac7d5d6b.png",
    "enigmimmo": MEDIA / "image-7f93cbf0.png",
    "ciel": MEDIA / "immagine-4e223d64.png",
}
BG_SRC = MEDIA / "image-cad2eeda.png"


def frames_of(path):
    im = Image.open(path).convert("RGBA")
    a = np.array(im)
    fg = a[:, :, 3] > 20
    lab, _ = ndimage.label(fg, structure=np.ones((3, 3)))
    comps = []
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        size = int((lab[sl] == i).sum())
        if size < 1500:  # ombre staccate dei salti e frammenti
            continue
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        comps.append((y0, x0, x1, y1))
    # ordina per riga (bande da 189px) poi da sinistra a destra
    comps.sort(key=lambda c: ((c[0] + c[3]) // 2 // 189, c[1]))
    out = []
    for (y0, x0, x1, y1) in comps:
        crop = im.crop((x0, y0, x1, y1))
        alpha = np.array(crop)[:, :, 3]
        # ancora X: centro dei pixel alfa nelle ultime 14 righe (ombra/piedi)
        bottom = alpha[-14:, :] > 20
        cols = np.where(bottom.any(axis=0))[0]
        anchor_x = float((cols.min() + cols.max()) / 2) if len(cols) else crop.width / 2
        out.append((crop, round(anchor_x, 1)))
    return out


def frames_grid(path,cols=8,rows=3):
    im=Image.open(path).convert("RGBA"); out=[]
    for r in range(rows):
        for c in range(cols):
            cell=im.crop((c*im.width//cols,r*im.height//rows,(c+1)*im.width//cols,(r+1)*im.height//rows))
            box=cell.getbbox()
            if not box: continue
            crop=cell.crop(box); out.append((crop,round(crop.width/2,1)))
    return out

def main():
    sprites = {}
    for name, path in SHEETS.items():
        fr = frames_grid(path,{'sciascillo':8,'bass':9,'zechs':10,'momo':7,'enigmimmo':9,'ciel':8}[name],3 if name=='ciel' else 4)
        for i, (img, ax) in enumerate(fr):
            sprites[f"{name}_{i}"] = (img, ax)
        print(name, len(fr), "frame")

    # impacchetta a scaffali
    W = 2048
    x = y = shelf_h = 0
    atlas = {}
    sheet = Image.new("RGBA", (W, 1600), (0, 0, 0, 0))
    for name, (img, ax) in sorted(sprites.items(), key=lambda kv: -kv[1][0].height):
        if x + img.width > W:
            x, y, shelf_h = 0, y + shelf_h + 2, 0
        sheet.alpha_composite(img, (x, y))
        atlas[name] = [x, y, img.width, img.height, ax]
        x += img.width + 2
        shelf_h = max(shelf_h, img.height)
    sheet = sheet.crop((0, 0, W, y + shelf_h))
    (ROOT / "assets").mkdir(exist_ok=True)
    sheet.save(
        ROOT / "assets/sprites.png", optimize=True)
    (ROOT / "assets/atlas.json").write_text(json.dumps(atlas))
    print("atlante", sheet.size, "sprite", len(atlas))

    bg = Image.open(BG_SRC).convert("RGB")
    bg.save(ROOT / "assets/bg-akihabara.jpg", quality=86, optimize=True)
    print("sfondo", bg.size)


if __name__ == "__main__":
    main()
