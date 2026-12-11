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
    for needed in ("buy", "main", "end"):
        if needed not in parts:
            sys.exit("src/zara.html: missing block @" + needed)
    return parts


def minify_css(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    return re.sub(r"\s*\n\s*", "\n", css).strip()


def main():
    assets = ASSETS
    if "--assets" in sys.argv:
        assets = sys.argv[sys.argv.index("--assets") + 1].rstrip("/")
    js = (ROOT / "src" / "zara.js").read_text(encoding="utf-8")
    css = (ROOT / "src" / "zara.css").read_text(encoding="utf-8")
    parts = blocks((ROOT / "src" / "zara.html").read_text(encoding="utf-8"))
    css = minify_css(css)
    out =(js.replace("'__ASSETS__'", json.dumps(assets))
             .replace("__CSS__", json.dumps(css, ensure_ascii=False))
             .replace("__HTML_BUY__", json.dumps(parts["buy"], ensure_ascii=False))
             .replace("__HTML_MAIN__", json.dumps(parts["main"], ensure_ascii=False))
             .replace("__HTML_END__", json.dumps(parts["end"], ensure_ascii=False)))
    if "__CSS__" in out or "__HTML_" in out:
        sys.exit("placeholder left in output")
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    (dist / "kailah-zara.js").write_text(out, encoding="utf-8", newline="\n")
    print("dist/kailah-zara.js", len(out.encode("utf-8")), "bytes, assets:", assets)

    box_css = minify_css((ROOT / "src" / "box.css").read_text(encoding="utf-8"))
    box_html = (ROOT / "src" / "box.html").read_text(encoding="utf-8")
    box = ((ROOT / "src" / "box.js").read_text(encoding="utf-8")
           .replace("'__ASSETS__'", json.dumps(assets))
           .replace("= __CSS__", "= " + json.dumps(box_css, ensure_ascii=False))
           .replace("= __HTML__", "= " + json.dumps(box_html, ensure_ascii=False)))
    if "= __CSS__" in box or "= __HTML__" in box:
        sys.exit("placeholder left in box output")
    (dist / "kailah-box.js").write_text(box, encoding="utf-8", newline="\n")
    print("dist/kailah-box.js", len(box.encode("utf-8")), "bytes")

    liv_css = minify_css((ROOT / "src" / "liv.css").read_text(encoding="utf-8"))
    liv_html = (ROOT / "src" / "liv.html").read_text(encoding="utf-8")
    liv = ((ROOT / "src" / "liv.js").read_text(encoding="utf-8")
           .replace("'__ASSETS__'", json.dumps(assets))
           .replace("= __CSS__", "= " + json.dumps(liv_css, ensure_ascii=False))
           .replace("= __HTML__", "= " + json.dumps(liv_html, ensure_ascii=False)))
    if "= __CSS__" in liv or "= __HTML__" in liv:
        sys.exit("placeholder left in liv output")
    (dist / "kailah-liv.js").write_text(liv, encoding="utf-8", newline="\n")
    print("dist/kailah-liv.js", len(liv.encode("utf-8")), "bytes")


if __name__ == "__main__":
    main()
