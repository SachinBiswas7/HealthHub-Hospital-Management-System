"""Dependency-free checks for the static site."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PAGES = sorted(ROOT.glob("*.html"))

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.references = []
        self.tags = Counter()
        self.forms = 0
        self.demo_forms = 0
        self.package_cards = 0
    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        self.tags[tag] += 1
        if "id" in values:
            self.ids.append(values["id"])
        for attr in ("src", "href"):
            if attr in values:
                self.references.append(values[attr])
        if tag == "form":
            self.forms += 1
            if "data-demo" in values:
                self.demo_forms += 1
                assert values.get("method") == "post"
        if "package-card" in values.get("class", "").split():
            self.package_cards += 1

parsed = {}
for file in PAGES:
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    parsed[file.name] = page
    assert page.tags["h1"] == 1, file
    assert len(page.ids) == len(set(page.ids)), f"Duplicate IDs in {file}"
for name, page in parsed.items():
    for reference in page.references:
        parts = urlsplit(reference)
        if parts.scheme or parts.netloc:
            continue
        target = ROOT / unquote(parts.path) if parts.path else ROOT / name
        assert target.is_file(), f"Broken link: {name}: {reference}"
        if parts.fragment and target.suffix == ".html":
            assert parts.fragment in parsed[target.name].ids, f"Broken anchor: {name}: {reference}"
assert len(PAGES) == 9
assert parsed["package.html"].package_cards == 5
assert sum(page.demo_forms for page in parsed.values()) == 10
print("PASS: 9 HTML pages, 10 demo forms, 5 package cards, unique IDs and all local file/anchor references.")
