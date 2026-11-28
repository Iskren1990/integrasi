from pathlib import Path
import re
import xml.etree.ElementTree as ET

src = Path(r"C:\projects\playground\integrasi\client\public\integrasi_logo.svg")
text = src.read_text(encoding="utf-8")

# Drop the dark artboard.
text = re.sub(r'<rect width="1600" height="1020" fill="#1E1E1E"/>\s*', "", text, count=1)
text = re.sub(
    r'<path id="Vector" d="M0 0H1600V1020H0V0Z" fill="#191D21"/>\s*',
    "",
    text,
    count=1,
)

# Wordmark counters should punch through on a light header.
# Letter fills stay white for the stacked dark version; header mark omits the word.

root = ET.fromstring(text)
ns = {"svg": "http://www.w3.org/2000/svg"}
ET.register_namespace("", "http://www.w3.org/2000/svg")

# Wordmark path ids in this export.
word_ids = {
    "Vector_89",
    "Vector_90",
    "Vector_91",
    "Vector_92",
    "Vector_93",
    "Vector_94",
    "Vector_95",
    "Vector_96",
    "Vector_97",
    "Vector_98",
    "Vector_99",
}

def local(tag):
    return tag.split("}")[-1]


# Crystal-only copy: remove wordmark + clip to the N.
mark_root = ET.fromstring(text)
for el in list(mark_root.iter()):
    if local(el.tag) == "path" and el.get("id") in word_ids:
        parent = None
        for p in mark_root.iter():
            if el in list(p):
                parent = p
                break
        if parent is not None:
            parent.remove(el)

# Tight viewBox around the crystal (same layout as the 1600x1020 JPG).
mark_root.set("viewBox", "555 118 540 512")
mark_root.set("width", "540")
mark_root.set("height", "512")
mark_root.attrib.pop("fill", None)

mark_out = Path(r"C:\projects\playground\integrasi\client\public\integrasi-mark.svg")
# ElementTree serializes with ns; write via original string approach for fidelity.

# Simpler: string-based mark file.
mark_text = text
for wid in sorted(word_ids, key=len, reverse=True):
    mark_text = re.sub(
        rf'<path id="{wid}" d="[^"]+" fill="[^"]+"/>\s*',
        "",
        mark_text,
        count=1,
    )

mark_text = mark_text.replace(
    'width="1600" height="1020" viewBox="0 0 1600 1020"',
    'width="540" height="512" viewBox="555 118 540 512"',
)
mark_out.write_text(mark_text, encoding="utf-8")

# Full stacked logo on transparent bg, dark word for light pages.
full = text
full = full.replace('fill="#FEFEFE"', 'fill="#1A1E24"')
# counters in the word (holes) — only those specific paths were #131314 and sit in the word
# but crystal also uses #131314. Recolor only word counter ids.
full = re.sub(
    r'(<path id="Vector_90"[^>]*fill=)"#131314"',
    r'\1"#FFFFFF"',
    full,
)
full = re.sub(
    r'(<path id="Vector_93"[^>]*fill=)"#131314"',
    r'\1"#FFFFFF"',
    full,
)
full = full.replace(
    'width="1600" height="1020" viewBox="0 0 1600 1020"',
    'width="780" height="660" viewBox="410 110 790 660"',
)
src.write_text(full, encoding="utf-8")
print("wrote mark", mark_out, "bytes", mark_out.stat().st_size)
print("rewrote full logo", src.stat().st_size)
