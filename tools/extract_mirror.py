#!/usr/bin/env python3
"""Estrae le sprite mirror fornite da Francesco (sciascillo blu, Bass viola, Zechs rosso)."""
import json, pathlib
from PIL import Image
from extract_assets import frames_of, ROOT, MEDIA
SHEETS={"sciascillo":MEDIA/"image-b7740c1b.png","bass":MEDIA/"image-992acf31.png","zechs":MEDIA/"image-e21abffa.png","momo":MEDIA/"image-e6ce5ed5.png","enigmimmo":MEDIA/"image-7f4284a8.png","ciel":MEDIA/"immagine-03a4c48c.png"}
sprites={}
for name,path in SHEETS.items():
    fr=frames_of(path); print(name,len(fr),"frame mirror")
    for i,(img,ax) in enumerate(fr): sprites[f"{name}_{i}"]=(img,ax)
W=2048; x=y=shelf_h=0; atlas={}
sheet=Image.new("RGBA",(W,1600),(0,0,0,0))
for name,(img,ax) in sorted(sprites.items(),key=lambda kv:-kv[1][0].height):
    if x+img.width>W: x,y,shelf_h=0,y+shelf_h+2,0
    sheet.alpha_composite(img,(x,y)); atlas[name]=[x,y,img.width,img.height,ax]
    x+=img.width+2; shelf_h=max(shelf_h,img.height)
sheet=sheet.crop((0,0,W,y+shelf_h))
sheet.save(ROOT/"assets/sprites-mirror.png",optimize=True)
(ROOT/"assets/atlas-mirror.json").write_text(json.dumps(atlas))
print("atlante mirror",sheet.size,"sprite",len(atlas))
