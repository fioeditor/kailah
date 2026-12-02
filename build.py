"""Builds dist/kailah-zara.js from src/ (zara.js + zara.css + zara.html).

    python build.py                 # assets from the published jsDelivr version (@1)
    python build.py --assets URL    # another base URL for assets/ (tests)
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/kailah@1/assets"


def blocks(text):
    parts = {}
    for name, body in re.findall(r"<!-- @(\w+) -->\n(.*?)(?=<!-- @\w+ -->|\Z)", text, re.S):
        parts[name] = body.strip() + "\n"
    for needed in ("buy", "main", "reviews", "end"):
        if needed not in parts:
            sys.exit("src/zara.html: missing block @" + needed)
    return parts


def main():
    assets = ASSETS
    if "--assets" in sys.argv:
        assets = sys.argv[sys.argv.index("--assets") + 1].rstrip("/")
    js = (ROOT / "src" / "zara.js").read_text(encoding="utf-8")
    css = (ROOT / "src" / "zara.css").read_text(encoding="utf-8")
    parts = blocks((ROOT / "src" / "zara.html").read_text(encoding="utf-8"))
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s*\n\s*", "\n", css).strip()
    out = (js.replace("'__ASSETS__'", json.dumps(assets))
             .replace("__CSS__", json.dumps(css, ensure_ascii=False))
             .replace("__HTML_BUY__", json.dumps(parts["buy"], ensure_ascii=False))
             .replace("__HTML_MAIN__", json.dumps(parts["main"], ensure_ascii=False))
             .replace("__HTML_REVIEWS__", json.dumps(parts["reviews"], ensure_ascii=False))
             .replace("__HTML_END__", json.dumps(parts["end"], ensure_ascii=False)))
    if "__CSS__" in out or "__HTML_" in out:
        sys.exit("placeholder left in output")
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    (dist / "kailah-zara.js").write_text(out, encoding="utf-8", newline="\n")
    print("dist/kailah-zara.js", len(out.encode("utf-8")), "bytes, assets:", assets)


if __name__ == "__main__":
    main()
