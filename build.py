#!/usr/bin/env python3
"""Bundle src/ into one self-contained index.html (fonts, photos and all)."""
import base64, json
from pathlib import Path

root = Path(__file__).resolve().parent
src = root / "src"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()

FONTS = [("Playfair Display", "playfair-display", "normal", "700"), ("Playfair Display", "playfair-display-italic", "italic", "700"),
         ("Dancing Script", "dancing-script", "normal", "500 700"), ("Caveat", "caveat", "normal", "500 700"), ("Inter", "inter", "normal", "400 700")]
css = "".join(f'@font-face{{font-family:"{fam}";font-style:{style};font-weight:{w};font-display:swap;'
              f'src:url(data:font/woff2;base64,{b64(src / "fonts" / (f + ".woff2"))}) format("woff2")}}\n' for fam, f, style, w in FONTS)
data = json.loads((src / "content.json").read_text("utf-8"))
data["photos"] = ["data:image/jpeg;base64," + b64(src / "photos" / f"{i}.jpg") for i in (1, 2, 3)]

song = next((p for p in sorted(src.glob("song.*")) if p.suffix in (".mp3", ".m4a")), None)
if song:
    data["song"] = f"data:audio/{'mpeg' if song.suffix == '.mp3' else 'mp4'};base64," + b64(song)

html = (src / "template.html").read_text("utf-8")
for mark, text in (("/*CSS*/", css + (src / "style.css").read_text("utf-8")),
                   ("/*DATA*/", json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")),
                   ("/*JS*/", (src / "app.js").read_text("utf-8"))):
    assert html.count(mark) == 1, mark
    html = html.replace(mark, text)
(root / "index.html").write_text(html, "utf-8")
print(f"index.html: {len(html.encode()) // 1024} KB")
