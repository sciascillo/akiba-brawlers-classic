#!/usr/bin/env python3
"""Estrae le sprite mirror fornite da Francesco (sciascillo blu, Bass viola, Zechs rosso)."""
import json, pathlib
from PIL import Image
from extract_assets import frames_of, ROOT, MEDIA
SHEETS={"sciascillo":MEDIA/"image-b7740c1b.png","bass":MEDIA/"image-992acf31.png","zechs":MEDIA/"image-e21abffa.png","momo":MEDIA/"image-e6ce5ed5.png","enigmimmo":MEDIA/"image-7f4284a8.png","ciel":MEDIA/"immagine-03a4c48c.png"}
def frames_grid(path,cols=8,rows=3):
    im=Image.open(path).convert("RGBA"); out=[]
    for r in range(rows):
        for c in range(cols):
            cell=im.crop((c*im.width//cols,r*im.height//rows,(c+1)*im.width//cols,(r+1)*im.height//rows))
            box=cell.getbbox()
            if box:
                crop=cell.crop(box); out.append((crop,round(crop.width/2,1)))
    return out
sprites={}
for name,path in SHEETS.items():
    fr=frames_grid(path,{'sciascillo':8,'bass':9,'zechs':10,'momo':7,'enigmimmo':9,'ciel':8}[name],3 if name=='ciel' else 4); print(name,len(fr),"frame mirror")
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
