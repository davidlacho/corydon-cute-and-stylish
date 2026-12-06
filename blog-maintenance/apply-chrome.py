#!/usr/bin/env python3
"""Stamp the shared header and footer into every static page.

The site has no framework and no build step. The header (partials/nav.html)
and the footer plus the mobile booking bar (partials/footer.html) are copied
verbatim into each page between these markers:

    <!-- site-nav -->      ... <!-- /site-nav -->
    <!-- site-footer -->   ... <!-- /site-footer -->

Edit the partials, then run this from the repo root:

    python3 blog-maintenance/apply-chrome.py          # rewrite pages
    python3 blog-maintenance/apply-chrome.py --check  # exit 1 if any page is stale

A new post only needs the two empty marker pairs; this script fills them.
The current section gets aria-current="page" from the page's file name.

It also stamps a short content hash on every link to the site's own CSS and
JS (/blog-styles.min.css?v=1a2b3c4d), so browsers fetch a stylesheet or
script again whenever it changes. Run it after every CSS or JS edit.
"""
import glob
import hashlib
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAV = open(os.path.join(ROOT, "partials", "nav.html"), encoding="utf-8").read().strip()
FOOTER = open(os.path.join(ROOT, "partials", "footer.html"), encoding="utf-8").read().strip()

ASSET = re.compile(r'(?P<pre>(?:href|src)=")/(?P<file>[\w.-]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(?=")')
_hashes = {}


def version(name):
    if name not in _hashes:
        path = os.path.join(ROOT, name)
        _hashes[name] = hashlib.sha1(open(path, "rb").read()).hexdigest()[:8] if os.path.isfile(path) else None
    return _hashes[name]


def bust(text):
    def sub(m):
        v = version(m.group("file"))
        return m.group(0) if v is None else f'{m.group("pre")}/{m.group("file")}?v={v}'
    return ASSET.sub(sub, text)


BLOCK = re.compile(r"(?P<indent>[ \t]*)<!-- (?P<name>site-nav|site-footer) -->.*?<!-- /(?P=name) -->", re.S)


def section_for(filename):
    if filename == "index.html":
        return "home"
    if filename == "events.html":
        return "events"
    if filename == "blog.html" or filename.startswith("blog-"):
        return "blog"
    return None


def render(name, filename, indent):
    html = NAV if name == "site-nav" else FOOTER
    section = section_for(filename)
    if name == "site-nav" and section:
        html = html.replace(f'data-nav="{section}"', f'data-nav="{section}" aria-current="page"', 1)
    body = "\n".join((indent + line) if line.strip() else "" for line in html.splitlines())
    return f"{indent}<!-- {name} -->\n{body}\n{indent}<!-- /{name} -->"


def stamp(text, filename):
    return BLOCK.sub(lambda m: render(m.group("name"), filename, m.group("indent")), text)


def main():
    check = "--check" in sys.argv
    pages = sorted(glob.glob(os.path.join(ROOT, "*.html")))
    stale, missing = [], []
    for path in pages:
        filename = os.path.basename(path)
        text = open(path, encoding="utf-8").read()
        if "<!-- site-nav -->" not in text:
            if filename.startswith("blog") or filename in ("index.html", "events.html"):
                missing.append(filename)
            new = bust(text)
        else:
            new = bust(stamp(text, filename))
        if new != text:
            stale.append(filename)
            if not check:
                open(path, "w", encoding="utf-8").write(new)
    if missing:
        print("Pages without <!-- site-nav --> markers:", ", ".join(missing))
    if check:
        if stale or missing:
            print(f"{len(stale)} page(s) out of date: {', '.join(stale[:10])}")
            sys.exit(1)
        print("OK: header and footer are current on every page")
    else:
        print(f"Stamped {len(stale)} page(s)")
    sys.exit(1 if missing else 0)


if __name__ == "__main__":
    main()
