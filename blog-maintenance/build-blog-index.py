#!/usr/bin/env python3
"""Regenerate the article grid on blog.html from articles-data.js.

blog.html is static HTML. Its card grid sits between

    <!-- articles:start --> ... <!-- articles:end -->

and the guide count (in the blog.html masthead and on index.html) between

    <!-- article-count -->204<!-- /article-count -->

Both are rebuilt from articles-data.js, newest first, so a post added to
articles-data.js appears on the index after one run:

    python3 blog-maintenance/build-blog-index.py          # rewrite blog.html
    python3 blog-maintenance/build-blog-index.py --check  # exit 1 if stale

The blogPost JSON-LD array in blog.html is still edited by hand, and
check-blog-listing.py still compares every copy.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, "blog.html")

js = open(os.path.join(ROOT, "articles-data.js"), encoding="utf-8").read()
articles = json.loads(js[js.index("["):js.rindex("]") + 1])
articles.sort(key=lambda a: (a["date"], a["title"]), reverse=True)

IND = " " * 20


def attr(s):
    return html.escape(html.unescape(s or ""), quote=True)


def text(s):
    # Titles and descriptions in articles-data.js may already hold entities.
    return html.escape(html.unescape(s or ""), quote=False)


def card(a, i):
    spans = re.findall(r"<span>(.*?)</span>", a.get("metaHtml", ""), re.S)
    meta = "\n".join(f"{IND}            <span>{s.strip()}</span>" for s in spans)
    loading = 'loading="eager"' if i < 3 else 'loading="lazy"'
    return (
        f'{IND}<a href="{a["url"]}" class="article-card" data-reveal data-category="{a["category"]}" '
        f'data-date="{a["date"]}" data-title="{attr(a["title"])}">\n'
        f'{IND}    <div class="article-image">\n'
        f'{IND}        <img src="{attr(a["image"])}" alt="{attr(a.get("imageAlt", ""))}" width="1200" height="800" {loading} decoding="async">\n'
        f'{IND}    </div>\n'
        f'{IND}    <div class="article-content">\n'
        f'{IND}        <div class="article-meta">\n{meta}\n{IND}        </div>\n'
        f'{IND}        <h2>{text(a["title"])}</h2>\n'
        f'{IND}        <p>{text(a["description"])}</p>\n'
        f'{IND}        <span class="read-more">Read the guide</span>\n'
        f'{IND}    </div>\n'
        f'{IND}</a>'
    )


def build(doc):
    grid = "\n".join(card(a, i) for i, a in enumerate(articles))
    doc, n = re.subn(
        r"(<!-- articles:start -->).*?\n([ \t]*<!-- articles:end -->)",
        lambda m: m.group(1) + "\n" + grid + "\n" + m.group(2),
        doc,
        flags=re.S,
    )
    if n != 1:
        sys.exit("blog.html: articles:start/end markers not found exactly once")
    doc = re.sub(
        r"<!-- article-count -->\d*<!-- /article-count -->",
        f"<!-- article-count -->{len(articles)}<!-- /article-count -->",
        doc,
    )
    return doc


def main():
    doc = open(PATH, encoding="utf-8").read()
    new = build(doc)
    home_path = os.path.join(ROOT, "index.html")
    home = open(home_path, encoding="utf-8").read()
    new_home = re.sub(
        r"<!-- article-count -->\d*<!-- /article-count -->",
        f"<!-- article-count -->{len(articles)}<!-- /article-count -->",
        home,
    )
    if "--check" in sys.argv:
        if new != doc or new_home != home:
            print("blog.html grid is out of date; run build-blog-index.py")
            sys.exit(1)
        print(f"OK: blog.html lists {len(articles)} guides")
        return
    if new != doc:
        open(PATH, "w", encoding="utf-8").write(new)
    if new_home != home:
        open(home_path, "w", encoding="utf-8").write(new_home)
    print(f"blog.html: {len(articles)} guides")


if __name__ == "__main__":
    main()
