#!/usr/bin/env python3
"""Costruisce index.html autosufficiente incorporando sfondo e sprite."""
import base64
import pathlib

ROOT = pathlib.Path(__file__).parent.parent


def data_uri(path, mime):
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


def main():
    html = (ROOT / "tools/template.html").read_text()
    html = html.replace("__BG_DATA__", data_uri(ROOT / "assets/bg-akihabara.jpg", "image/jpeg"))
    html = html.replace("__SPRITES_DATA__", data_uri(ROOT / "assets/sprites.webp", "image/webp"))
    html = html.replace("__LOGO_DATA__", data_uri(ROOT / "assets/logo.webp", "image/webp"))
    html = html.replace("__FAVICON_DATA__", data_uri(ROOT / "assets/favicon.png", "image/png"))
    html = html.replace("__ATLAS_JSON__", (ROOT / "assets/atlas.json").read_text())
    html = html.replace("__SPRITES_MIRROR_DATA__", data_uri(ROOT / "assets/sprites-mirror.webp", "image/webp"))
    html = html.replace("__ATLAS_MIRROR_JSON__", (ROOT / "assets/atlas-mirror.json").read_text())
    (ROOT / "index.html").write_text(html)
    print("index.html", len(html), "byte")


if __name__ == "__main__":
    main()
