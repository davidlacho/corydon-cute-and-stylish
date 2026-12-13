# CLAUDE.md — staywinnipeg.ca

Project conventions for this repository. The site is a static, hand-maintained
HTML site deployed on push to `main` (Netlify/Cloudflare Pages).

Companion document: `blog-maintenance/AGENT-INSTRUCTIONS.md` is the playbook for
the daily automated blog-freshness run. This file is the structural and stylistic
reference that any post must satisfy; read both before creating or editing posts.

The sections below document the structure and requirements for creating blog
posts on the staywinnipeg.ca website.

## File Naming Convention

- Blog posts must be named: `blog-[topic].html`
- Use lowercase with hyphens (kebab-case)
- Examples: `blog-winnipeg-jets.html`, `blog-the-forks.html`, `blog-corydon-guide.html`

## Required HTML Structure

### 1. DOCTYPE and Head Section

```html
<!DOCTYPE html>
<html lang="en-CA">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### 2. Primary Meta Tags (Required)

```html
<!-- Primary Meta Tags -->
<title>[Post Title]</title>
<meta name="title" content="[Post Title]">
<meta name="description" content="[150-160 character description for SEO]">
<meta name="keywords" content="[comma-separated keywords]">
<meta name="author" content="Stay Winnipeg">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://staywinnipeg.ca/blog-[topic].html">
<link rel="alternate" hreflang="en-CA" href="https://staywinnipeg.ca/blog-[topic].html">
<link rel="alternate" hreflang="x-default" href="https://staywinnipeg.ca/blog-[topic].html">
```

### 3. Open Graph Meta Tags (Required for Social Sharing)

```html
<!-- Open Graph / Facebook -->
<meta property="og:type" content="article">
<meta property="og:url" content="https://staywinnipeg.ca/blog-[topic].html">
<meta property="og:title" content="[Post Title]">
<meta property="og:description" content="[Description for social sharing]">
<meta property="og:image" content="[Full URL to hero image]">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="800">
<meta property="og:site_name" content="Stay Winnipeg">
<meta property="og:locale" content="en_CA">
<meta property="article:published_time" content="YYYY-MM-DDTHH:MM:SS+00:00">
<meta property="article:modified_time" content="YYYY-MM-DDTHH:MM:SS+00:00">
<meta property="article:author" content="Stay Winnipeg">
<meta property="article:section" content="[Category]">
<meta property="article:tag" content="[Tag 1]">
<meta property="article:tag" content="[Tag 2]">
```

### 4. Twitter Meta Tags (Required)

```html
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:url" content="https://staywinnipeg.ca/blog-[topic].html">
<meta name="twitter:title" content="[Post Title]">
<meta name="twitter:description" content="[Description for Twitter]">
<meta name="twitter:image" content="[Full URL to hero image]">
```

### 5. Required Links, Fonts, Stylesheet and Script

```html
<link rel="icon" type="image/png" href="/home-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Libre+Franklin:wght@400;500;600&display=swap" as="style">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Libre+Franklin:wght@400;500;600&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Libre+Franklin:wght@400;500;600&display=swap" rel="stylesheet"></noscript>

<link rel="stylesheet" href="/blog-styles.min.css">
<script src="/site.js" defer></script>
```

Use `<html lang="en-CA" class="no-js">`; `site.js` swaps it to `js`.

### 6. CSS

- `blog-styles.css` is the shared stylesheet for **every** page: tokens, type,
  header, footer, buttons, article layout, callouts, guide cards, calendar base.
  Pages link the minified copy, `/blog-styles.min.css`.
- `styles.css` holds homepage-only rules; `index.html` loads
  `/blog-styles.min.css` and then `/styles.min.css`.
- `events-styles.css` holds calendar rules for `events.html` (`/events-styles.min.css`).
- Never put a `<style>` block or `style=""` attribute in a page.
- Edit the source `.css`, never the `.min.css`, and regenerate after every change:
  ```bash
  npx --yes csso-cli blog-styles.css -o blog-styles.min.css
  npx --yes csso-cli styles.css -o styles.min.css
  npx --yes csso-cli events-styles.css -o events-styles.min.css
  ```
- Then run `python3 blog-maintenance/apply-chrome.py`. It stamps a content hash
  on every CSS and JS link (`/blog-styles.min.css?v=1a2b3c4d`) so browsers fetch
  the new file instead of a cached old one. Do the same after any JS edit.
- The house style (palette, no gradients or shadows, square corners except the
  shared arch and sun motifs, motion rules) is in
  `blog-maintenance/AGENT-INSTRUCTIONS.md` under "House style".

### 7. No React, no framework (owner's preference, 2026-12-06)

The site is static HTML. Every word a reader or crawler needs is in the HTML
file; JavaScript only enhances it. There is no React, no JSX, no build step
and no `<div id="root">`. Do not reintroduce them.

| Script | Loaded by | What it does |
| --- | --- | --- |
| `/site.js` | every page | GA4, `no-js` to `js`, mobile menu drawer, header hairline on scroll, `data-reveal` scroll reveal |
| `/home.js` | `index.html` | photo slideshow, reviews row from `#guest-reviews-data`, lazy Leaflet map |
| `/blog-index.js` | `blog.html` | filter, sort, hides posts dated after the visitor's local day |
| `/events-calendar.js` | `events.html` | day, week and month calendar from `events-data.js` |

### 8. Page Skeleton (posts)

The shared header and footer are stamped into each page between marker
comments by `blog-maintenance/apply-chrome.py` from `partials/nav.html` and
`partials/footer.html` (the footer partial also holds the land acknowledgement
and the mobile "Book on Airbnb" bar). A new post only needs the empty markers:

```html
<body class="page-article">
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <!-- site-nav --><!-- /site-nav -->

    <main id="main-content">
        <article class="container">
            <div class="article-header">
                <a href="https://staywinnipeg.ca/blog.html" class="back-link">Back to blog</a>
                <h1>[Post Title]</h1>
                <div class="article-meta">
                    <span>Category</span> • <span>X min read</span> • <span>Month Day, Year</span>
                </div>
            </div>

            <div class="article-hero-image">
                <img src="[image URL]" alt="[descriptive alt text]" loading="eager">
            </div>

            <div class="article-body">
                <!-- Content goes here. The first <p> is styled as the lede:
                     make it the direct answer to the post's main question. -->
            </div>
        </article>
    </main>

    <!-- site-footer --><!-- /site-footer -->

    <!-- JSON-LD blocks (see below) -->
</body>
```

Then run `python3 blog-maintenance/apply-chrome.py` to fill the markers. To
change the header or footer on every page, edit the partial and run the same
script; `--check` exits 1 if any page is out of date.

## Homepage (index.html)

The homepage is hand-maintained static HTML. Its sections are headed by the
questions guests ask (what the house is like, what guests say, amenities, what
is nearby, FAQ), each opening with a direct answer, which is what answer
engines and AI search quote.

- The FAQ is visible `<details>` markup; the `FAQPage` JSON-LD in `<head>` must
  carry the same questions and answers word for word (the rating question is
  deliberately left out of the JSON-LD). Change both together.
- Structured data is one `@graph` (Organization, WebSite, WebPage,
  LodgingBusiness with an Accommodation) plus the FAQPage. No `aggregateRating`
  or `review` markup anywhere (see "Review Update Workflow").
- Hero slideshow photos are served as WebP (`images/<name>-800w.webp` and
  `-1200w.webp`, generated from the JPG with Pillow at quality ~78). The photo
  list and alt text live in `PHOTOS` in `home.js`. Photo `...-00001` is the
  static first image in the HTML and is preloaded in `<head>`; keep the
  preload's `imagesizes` equal to `HERO_SIZES` in `home.js`. The frame is 3:2
  because every house photo is landscape; do not crop it to a portrait shape. Only the current,
  next and previous photos are fetched.
- The reviews row renders the 30 newest five-star reviews from
  `#guest-reviews-data`; all reviews stay in that JSON block.
- The guide count (`<!-- article-count -->`) is updated by `build-blog-index.py`.
- The site is served by GitHub Pages, which ignores `_headers` and `.htaccess` and sends
  `Cache-Control: max-age=600` for everything. Long cache lifetimes need a CDN in front.

## Content Structure Guidelines

### Headings Hierarchy

- Use `<h1>` only once for the main title (in article-header)
- Use `<h2>` for major sections
- Use `<h3>` for subsections within h2 sections
- Headings use Fraunces automatically

### Paragraphs

- Keep paragraphs focused and readable (3-5 sentences)
- Use `<p>` tags for all body text
- Line height is 1.7 for readability

### Special Content Boxes

#### Highlight Box (Yellow/Orange accent)
```html
<div class="highlight-box">
    <p><strong>[Title]:</strong> [Content with helpful tips or interesting facts]</p>
</div>
```

#### Info Box (Teal accent)
```html
<div class="info-box">
    <p><strong>[Title]:</strong> [Informational content]</p>
</div>
```

#### Warning Box (Orange accent - use sparingly)
```html
<div class="warning-box">
    <p><strong>[Warning Title]:</strong> [Important warning or caution]</p>
</div>
```

### Lists

- Use `<ul>` for unordered lists
- Use `<li>` for list items
- Lists automatically have proper spacing

### Links

- External links: `<a href="[url]" target="_blank" rel="noopener noreferrer">[text]</a>`
- Internal links: `<a href="https://staywinnipeg.ca/[page].html">[text]</a>`
- Always use descriptive link text
- **Links to the Airbnb listing always go through the redirect page**, never straight to
  airbnb.ca: `<a href="/book-now.html?source=[post-slug-without-blog-]" target="_blank" rel="nofollow noopener noreferrer">[text]</a>`.
  `book-now.html` records the click in Google Analytics (with `source`) and then forwards to
  the listing. Owner's rule, 2026-11-25. `check-blog-listing.py` fails if any page links to
  the listing directly. The only exceptions are `book-now.html` and `reviews-now.html`
  themselves and JSON-LD `"sameAs"` values, which are not clickable links.

### Images

- Hero image: Use in `article-hero-image` div with `loading="eager"`
- Hero images must be unique across posts: grep `articles-data.js` for the file name or Unsplash photo id before using one, and pick another if a post already has it
- Other images: Use `loading="lazy"` for performance
- Always include descriptive `alt` text
- Images can be from `/images/` directory or external URLs (Unsplash, etc.)
- Recommended size: 1200x800px for hero images
- **Tall, narrow images** (e.g. newspaper clippings, vertical scans): wrap the `<img>` in `<figure class="article-figure--clipping">...</figure>` so the image stays centred, keeps a sensible max width, and is not upscaled to full column width (styles live in `blog-styles.css`)

## Footer (Required, automatic)

The footer comes from `partials/footer.html`, stamped by `apply-chrome.py`. It
holds the guide links, site and legal links, the registration number, the
mobile "Book on Airbnb" bar and the **land acknowledgement**, which is required
on every page:

"We acknowledge that we are on Treaty 1 territory, the traditional lands of the Anishinaabe, Cree, Oji-Cree, Dakota, and Dene peoples, and the homeland of the Métis Nation."

## JSON-LD Structured Data (Required for SEO)

Every post carries two blocks: the `BlogPosting` and a `BreadcrumbList`.

```html
<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "[Post Title]",
    "description": "[SEO description]",
    "author": {"@type": "Organization", "name": "Stay Winnipeg", "url": "https://staywinnipeg.ca/"},
    "datePublished": "YYYY-MM-DD",
    "dateModified": "YYYY-MM-DD",
    "publisher": {
        "@type": "Organization", "name": "Stay Winnipeg", "url": "https://staywinnipeg.ca/",
        "logo": {"@type": "ImageObject", "url": "https://staywinnipeg.ca/home-icon.png"}
    },
    "image": "[Full https:// URL to hero image]",
    "mainEntityOfPage": {"@type": "WebPage", "@id": "https://staywinnipeg.ca/blog-[topic].html"},
    "inLanguage": "en-CA"
}
</script>
<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Stay Winnipeg", "item": "https://staywinnipeg.ca/"},
        {"@type": "ListItem", "position": 2, "name": "Winnipeg guides", "item": "https://staywinnipeg.ca/blog.html"},
        {"@type": "ListItem", "position": 3, "name": "[Post Title]", "item": "https://staywinnipeg.ca/blog-[topic].html"}
    ]
}
</script>
```

`og:image` and `twitter:image` must be absolute `https://staywinnipeg.ca/...` URLs.

## Post-Creation Checklist

After creating a new blog post, you MUST:

1. ✅ **Fill the header and footer**
   - Run `python3 blog-maintenance/apply-chrome.py` (the post needs the empty
     `site-nav` and `site-footer` marker pairs).

2. ✅ Add the post to `articles-data.js`
   - Add article metadata to `/articles-data.js` in the `ARTICLES_DATA` array
   - Its card in `blog.html` is generated from this entry by `build-blog-index.py` (step 4)
   - Format for articles-data.js:
   ```javascript
   {
       "url": "/blog-[topic].html",
       "category": "[winnipeg|hosting|travel]",
       "date": "YYYY-MM-DD",
       "title": "[Post Title]",
       "image": "[image URL]",
       "imageAlt": "[alt text]",
       "description": "[150-160 character description]",
       "metaHtml": "<span>[Emoji] Category</span>\n<span>⏱️ X min read</span>\n<span>📅 Month Day, Year</span>"
   }
   ```

3. ✅ **CRITICAL: Add JSON-LD entry to `blog.html` structured data section**
   - **MUST be added to the `blogPost` array in the JSON-LD structured data** (around line 1116 in blog.html)
   - Format:
   ```json
   {
       "@type": "BlogPosting",
       "headline": "[Post Title]",
       "url": "https://staywinnipeg.ca/blog-[topic].html",
       "description": "[SEO description matching articles-data.js]",
       "author": {
           "@type": "Person",
           "name": "Stay Winnipeg"
       },
       "datePublished": "YYYY-MM-DD",
       "dateModified": "YYYY-MM-DD"
   }
   ```
   - **This is REQUIRED for SEO** - search engines use this structured data to understand blog content
   - **Location**: Find the `<script type="application/ld+json">` tag with `"@type": "Blog"` and add to the `"blogPost": [...]` array
   - **VERIFY**: After adding, check that ALL blog posts from `articles-data.js` are represented in this array

4. ✅ **Regenerate the `blog.html` card grid**
   - Run `python3 blog-maintenance/build-blog-index.py`. It rewrites the grid
     between `<!-- articles:start -->` and `<!-- articles:end -->` from
     `articles-data.js`, newest first, and updates the guide counts on
     `blog.html` and `index.html`. Never hand-write a card.

5. ✅ Add the post to `sitemap.xml`
   - Format:
   ```xml
   <url>
       <loc>https://staywinnipeg.ca/blog-[topic].html</loc>
       <lastmod>YYYY-MM-DD</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
   </url>
   ```

6. ✅ Add every commercial business the post names to `blog-maintenance/business-ledger.json`
   - Restaurants, cafés, bars, breweries, distilleries, shops, markets, bakeries, spas, tour
     operators, clubs and food-hall vendors all count; museums, parks, festivals and
     government sites do not.
   - New entry: `name`, `address` (only if the post states it, else `""`), `pages` with this
     post's filename, `status: "open"`, `last_verified` today. If the business already has an
     entry, append this filename to its `pages`.
   - The daily agent verifies the stalest entries in rotation and corrects every page in
     `pages` when a business closes or moves, so an unlisted business is one that will
     silently go stale on the site.

7. ✅ Regenerate `llms.txt`
   - Run `python3 blog-maintenance/update-llms.py` from the repo root. It rebuilds the
     "Content Overview" and "Content Pages by Category" sections from `articles-data.js`
     (every post as a Markdown link, newest first), updates the post counts under
     "Site Structure", and sets "Last Updated" to today.
   - Do not edit the post lists by hand; the script is the source of truth for them.
     Other sections of `llms.txt` (property facts, review counts, keywords) are still
     edited by hand.

8. ✅ Run the listing check
   - Run `python3 blog-maintenance/check-blog-listing.py` from the repo root. It
     confirms that every post in `articles-data.js` also appears in
     `articles_data.json`, the `blog.html` card grid, the `blog.html` `blogPost`
     JSON-LD and `sitemap.xml`, with the same title and description everywhere.
   - It must print `OK` before you commit. Run it after retitling or refreshing a
     post as well, since those change the same copies.

## Events Calendar (events.html)

`events.html` is the Events tab: a calendar of what is on in Winnipeg with day, week
and month views (week is the default, opening on the current week). Every event on
it links to the blog post that covers that event, so **an event can only be on the
calendar if its post exists**.

### Files

- `events-data.js` holds the `EVENTS_DATA` array, one object per dated event:
  ```javascript
  {
      "title": "Festival du Voyageur",            // short name shown on the calendar
      "url": "/blog-festival-du-voyageur.html",   // the post that covers it; the file must exist
      "start": "2027-02-12",                      // first day, YYYY-MM-DD
      "end": "2027-02-21",                        // last day (same as start for one day)
      "time": "5 p.m.",                           // optional display string
      "venue": "Whittier Park, St. Boniface",     // optional
      "status": "confirmed"                       // or "typical" (usual window, organiser has not announced)
  }
  ```
  Keep the array sorted by `start`. A long season (a skating trail, a light show)
  is one entry spanning its opening and closing dates. A recurring game is one
  entry per dated game the post actually names; do not list a whole sports
  season day by day.
- `blog-maintenance/update-events.py` validates the data (every `url` must be an
  existing `blog-*.html`, dates must be real and ordered, `status` must be
  `confirmed` or `typical`) and regenerates the two marked spans in `events.html`:
  the static "Upcoming events" list (what no-JS visitors and crawlers see) and the
  `ItemList` of schema.org `Event` objects (confirmed entries only). It also prints
  "stale" entries whose end date has passed. **Run it after every change to
  `events-data.js`** and never edit the generated spans by hand:
  ```bash
  python3 blog-maintenance/update-events.py          # validate and regenerate
  python3 blog-maintenance/update-events.py --check  # validate only
  ```
- `events-styles.css` is the page's stylesheet (minify to `events-styles.min.css`
  with `npx --yes csso-cli events-styles.css -o events-styles.min.css` after
  editing, the same rule as the other stylesheets). The calendar itself is
  plain JavaScript in `events-calendar.js`.
- The Events link lives in `partials/nav.html` and `partials/footer.html`; run
  `apply-chrome.py` after changing either.

### When a post is about a dated event

Add this to the post-creation checklist and to every event-page refresh:

9. ✅ Add or update the event in `events-data.js` (one entry per dated event the
   post covers, `url` pointing at the post), run
   `python3 blog-maintenance/update-events.py`, and bump the `events.html`
   `<lastmod>` in `sitemap.xml` to today. If the organiser has only a usual
   window and no announced dates, use `"status": "typical"`; switch it to
   `"confirmed"` on the day the dates are published. Never put an event on the
   calendar with a guessed date that the post itself does not state as typical.

The daily maintenance run keeps the calendar current; the rules for that are in
`blog-maintenance/AGENT-INSTRUCTIONS.md` under "Events calendar".

## Branch Hygiene

**Delete stale branches, always.** Owner's standing instruction (2026-11-03). Work
lands on `main`; a branch exists only to carry a change there.

- After a branch is merged into `main` (fast-forward or merge commit), delete it on
  the remote in the same session: `git push origin --delete <branch>`. Delete the
  local copy too (`git branch -d <branch>`).
- At the start or end of any session that touches git, run
  `git fetch --prune origin` and `git branch -r --merged origin/main`, and delete
  every merged remote branch other than `main`. Treat a branch whose every change
  already exists on `main` (a stranded daily-run branch whose post, ledger and
  changelog updates were later redone on `main`) as merged; check with
  `git log origin/main..origin/<branch>` plus a look at whether its new files exist
  on `main`.
- Never delete `main`, and never delete a branch that carries work `main` does not
  have; merge or report it instead.
- If the session's GitHub access cannot delete remote refs (the cloud sandbox proxy
  returns 403 on ref deletes), say so plainly and list the branches to delete by
  name so the owner can remove them in the GitHub UI.

## Page Update Requirements

**CRITICAL: When updating ANY page on the site (including index.html, blog.html, or any blog post), you MUST also update:**

1. ✅ **Update `sitemap.xml`**
   - Find the corresponding `<url>` entry for the page
   - Update the `<lastmod>` date to today's date (format: YYYY-MM-DD)
   - Example:
   ```xml
   <url>
       <loc>https://staywinnipeg.ca/blog-[topic].html</loc>
       <lastmod>2025-12-08</lastmod>  <!-- Update this date -->
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
   </url>
   ```

2. ✅ **Update `llms.txt`**
   - If content, structure, or metadata has changed significantly, update the relevant sections
   - Update counts if pages were added or removed
   - Update descriptions if page purpose or content has changed
   - Keep the file accurate and current

**This ensures:**
- Search engines are notified of content changes via the sitemap
- LLM documentation remains accurate for future AI interactions
- SEO and discoverability are maintained

## Review Update Workflow

**When the user asks to "update reviews" or add a new guest review, always complete all of the following in one task:**

### Metrics to track

Two separate counts are maintained:

1. **Total reviews** — used in public copy as `"X guest reviews"` and in the `#guest-reviews-data` block as `"aggregateRating.reviewCount"`. Increment by 1 for **every** new review.
2. **5-star reviews** — tracked internally in `llms.txt` only (e.g. `"87 5-star reviews (94 total reviews, …)"`). Increment by 1 only when the new review is 5 stars.

Also update `"aggregateRating.ratingValue"` only when the user explicitly provides a new average (e.g. `"4.91"`).

### 1. Update review data in `index.html` (`#guest-reviews-data`)

The reviews and the rating live in `<script type="application/json" id="guest-reviews-data">`
in `index.html`, directly after the `LodgingBusiness` JSON-LD. It is plain JSON with the
same shape as before (`aggregateRating` plus a `review` array), but it is **not**
schema.org markup, on purpose. Google's review-snippet rules forbid rating or review
markup for a business's own listing on its own site and for reviews copied from another
site (Airbnb), and doing it risks a manual spam action. The owner approved moving them
out of JSON-LD on 2026-11-25. Never put `aggregateRating`, `review` or a `Product`
wrapper with ratings back into any `application/ld+json` block on the site.

- Add each new **5-star** review object to the top of the `"review"` array (most recent first). Reviews rated below 5 are counted but never added; see "Only 5-star reviews" below.
- Fields: `author.name`, `datePublished` (`YYYY-MM-DD`), `reviewBody`, `reviewRating.ratingValue`.
- Keep review text factual and preserve guest wording unless the user asks for edits.
- **The host is always "Stay Winnipeg", never "David"** (owner's rule, 2026-12-06). When a
  review names the host, replace the name with "Stay Winnipeg" and the host's pronoun with
  "they" ("David was a great host, he..." becomes "Stay Winnipeg was a great host, they...").
  This applies to every page, post and data file; other people named David are unaffected.
- Increment `"aggregateRating.reviewCount"` by 1 per new review.
- Update `"aggregateRating.ratingValue"` only when explicitly provided.
- The homepage reviews row (`home.js`) reads this block automatically. The counts in the visible homepage copy are plain text and must be updated by hand (see step 2).

#### Only 5-star reviews go in the `"review"` array

- **Add a review object to the `"review"` array ONLY when its rating is 5.** Reviews rated 1 to 4 stars are never added to `index.html` or any other file on the site, in full, truncated, or excerpted. The owner set this rule on 2026-09-21 so that lower-rated review text stays out of search results and the homepage carousel.
- Lower-rated reviews still count toward the totals: include them in `"aggregateRating.reviewCount"`, the `"X guest reviews"` copy, and the total in `llms.txt`. Only 5-star reviews increment the 5-star tally.
- As a result, the number of objects in the `"review"` array equals the **5-star count** in `llms.txt` and is smaller than `reviewCount` (109 objects at a count of 119 as of 2026-09-21). This gap is intentional. When reconciling against the Airbnb profile, do not "restore" lower-rated reviews as missing entries.
- One specific case to watch: **Cheryl, 1 star, published around 2026-09-10 (reservation Sep 8–16, 2026; review begins "We actually didn't stay because…")**. Never add it. This is a different guest from the two earlier 5-star reviewers named Cheryl, whose reviews stay in the array.

### 2. Sync all public-facing count references

Search the repo for the old total (`"X guest reviews"`, `reviewCount": "X"`) and 5-star count before finishing. Every match below must use the new numbers.

**`index.html`**
- Meta tags: `description`, `DC.description`, `og:description`, `twitter:description`
- `<title>`-adjacent meta: `description` also feeds the WebPage `"description"` in the `@graph` JSON-LD
- Visible copy: the facts strip (`Guest reviews`), the reviews
  heading paragraph and `.reviews-score__label`, and the FAQ answer "How is the house rated?"
  (that question is not in the FAQPage JSON-LD)

**`blog-corydon-cute-stylish-winnipeg-airbnb.html`**
- Meta tags: `description`, `og:description`, `twitter:description`
- Article body copy (`"With X guest reviews"`, `"Our X guest reviews speak"`, etc.)
- Page JSON-LD: `"description"` (it carries no rating markup)

**`blog.html`**
- Run `build-blog-index.py` after changing the description in `articles-data.js` (it rebuilds the card)
- JSON-LD `"blogPost"` array entry description for the Corydon post

**`articles-data.js`**
- `description` field for `/blog-corydon-cute-stylish-winnipeg-airbnb.html` (source of the `blog.html` card)

**`articles_data.json`**
- Same Corydon post `description` (legacy fallback data — keep in sync with `articles-data.js`)

**`llms.txt`**
- `# Key Features` line: `"X 5-star reviews (Y total reviews, Z average rating)"`
- `# Review update workflow` section if guidance changed

### 3. Finish required maintenance

- Update `sitemap.xml` `<lastmod>` to today's date (`YYYY-MM-DD`) for every modified page:
  - `https://staywinnipeg.ca/` (`index.html`)
  - `https://staywinnipeg.ca/blog.html`
  - `https://staywinnipeg.ca/blog-corydon-cute-stylish-winnipeg-airbnb.html`
- Update `llms.txt` `# Last Updated` date when property stats change.
- Run required `pa11y` checks for edited pages (`index.html`, `blog.html`, `blog-corydon-cute-stylish-winnipeg-airbnb.html`, plus required homepage/blog checks).

### 4. Verification checklist

Before finishing, confirm:

- [ ] No stale total counts remain (`grep` for old `"X guest reviews"` and `reviewCount": "X"`)
- [ ] `aggregateRating.reviewCount` in the `index.html` `#guest-reviews-data` block matches the user's stated total, and `grep -c aggregateRating blog-corydon-cute-stylish-winnipeg-airbnb.html` returns 0
- [ ] `articles-data.js` and `articles_data.json` Corydon descriptions match `blog.html` and the blog post
- [ ] `llms.txt` documents both 5-star and total counts
- [ ] New review objects appear at the top of the `"review"` array in `index.html`
- [ ] No review object rated below 5 exists in the `"review"` array (`grep -c '"ratingValue": "[1-4]"' index.html` returns 0)

## Content Categories

Blog posts fall into three main categories:

1. **Winnipeg Attractions & Activities** (data-category="winnipeg")
   - Local guides, attractions, restaurants, neighborhoods, activities

2. **Hosting & Airbnb Philosophy** (data-category="hosting")
   - Hosting tips, design lessons, guest guides, hosting philosophy

3. **Travel Experiences & Stories** (data-category="travel")
   - Personal travel stories, experiences from other Airbnbs

## Writing Guidelines

- Write in a friendly, informative tone
- Use Canadian English spelling (e.g., "colour", "neighbourhood")
- Include relevant local context and connections to the Airbnb location
- Use descriptive, engaging headings
- Break up long paragraphs for readability
- Include practical tips and local insights
- Link to relevant external resources when appropriate
- Always mention the Airbnb location when relevant (Crescentwood, Corydon neighborhood)

## Image Guidelines

- Hero images should be high quality and relevant to the topic
- Use Unsplash or local images from `/images/` directory
- Optimize images for web (compressed, appropriate size)
- Always include descriptive alt text for accessibility
- Recommended formats: JPG, PNG, WebP

## SEO Best Practices

- Title tags: 50-60 characters
- Meta descriptions: 150-160 characters
- Use relevant keywords naturally in content
- Include internal links to other blog posts when relevant
- Use descriptive headings (H2, H3) with keywords
- Include structured data (JSON-LD)
- Ensure all images have alt text

## Shared Pieces

- `partials/nav.html` and `partials/footer.html`: the header and footer for
  every page, stamped in by `apply-chrome.py`, which also sets
  `aria-current="page"` on the current section.
- `site.js`: analytics, mobile menu (Escape, overlay and link clicks close it;
  focus returns to the toggle), scroll reveal for elements with `data-reveal`
  (only under `.js`, so content never depends on it).
- `blog.html`: the guide index. Cards are static HTML from `build-blog-index.py`;
  `blog-index.js` filters and sorts them and keeps the choice in the URL.
- `events.html`: the static "Upcoming events" list and Event JSON-LD come from
  `update-events.py`; `events-calendar.js` adds the interactive calendar.

## Example Blog Post Template

Copy any recent `blog-*.html` (for example `blog-rainy-day-winnipeg-itinerary.html`) as a template.

## Notes

- All dates should use format: YYYY-MM-DD
- All URLs should use HTTPS
- Always test links before publishing
- Ensure proper semantic HTML structure
- Maintain consistent formatting across all posts
- Keep file size reasonable (optimize images)

## Mobile-Friendly Requirements

**ALL pages on the site MUST be mobile-responsive.** This includes:

1. **Viewport Meta Tag**: Every HTML page must include:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```

2. **Shared Styles**: All blog posts and blog.html MUST use the shared stylesheet:
   ```html
   <link rel="stylesheet" href="/blog-styles.min.css">
   ```
   - Do NOT include inline `<style>` blocks in blog posts
   - The shared CSS includes comprehensive mobile responsive styles

3. **Shared header and footer**: static HTML stamped from `partials/` by
   `blog-maintenance/apply-chrome.py` (see "Page Skeleton").

4. **Mobile Breakpoints**:
   - `@media (max-width: 768px)` - Tablets and mobile devices
   - `@media (max-width: 480px)` - Small mobile devices
   - All layouts must adapt gracefully at these breakpoints

5. **Mobile Navigation**:
   - Mobile menu toggle button appears on screens ≤768px
   - Navigation slides in from the right on mobile
   - Overlay appears when mobile menu is open
   - Menu closes on link click, overlay click, or Escape key

6. **Responsive Typography**:
   - Font sizes scale down appropriately on mobile
   - Line heights remain readable
   - Headings maintain hierarchy

7. **Touch-Friendly Elements**:
   - All interactive elements must be at least 44x44px for touch targets
   - Adequate spacing between clickable elements
   - Buttons and links should have sufficient padding

8. **Content Layout**:
   - Single column layout on mobile
   - Grid layouts collapse to single column
   - Images scale to fit viewport width
   - Padding and margins adjust for smaller screens

9. **Testing**: Always test pages on:
   - Mobile devices (320px - 480px width)
   - Tablets (481px - 768px width)
   - Desktop (769px+ width)
   - Various browsers (Chrome, Safari, Firefox, Edge)

## Accessibility Requirements (WCAG 2.1 Level AA)

**ALL pages on the site MUST meet WCAG 2.1 Level AA accessibility standards.** This ensures the site is usable by people with disabilities and improves SEO.

### 1. Skip Links (Required)

Every page MUST include a skip link immediately after the `<body>` tag:

```html
<body>
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <!-- Rest of content -->
</body>
```

- Skip links allow keyboard users to bypass navigation and jump directly to main content
- The skip link is visually hidden but appears on keyboard focus
- Must target `#main-content` (the main landmark id)
- Styled in `blog-styles.css` and `styles.css` with proper focus states

### 2. Main Content Landmarks (Required)

All pages MUST have a properly identified main content area:

**Every page:** exactly one `<main id="main-content">`, which the skip link targets.

### 3. Semantic HTML Structure

Use proper semantic HTML elements:
- `<header class="site-header">` containing `<nav aria-label="Main navigation">`
- `<main>` for main content (with `id="main-content"`)
- `<footer class="site-footer">` for the footer
- `<article>` for blog post content
- `<section>` for distinct content sections
- Proper heading hierarchy: `<h1>` → `<h2>` → `<h3>` (never skip levels)

### 4. ARIA Labels and Roles

**Navigation:**
- Navigation is a plain `<nav aria-label="Main navigation">` with a list of links
  (no `menubar`/`menuitem` roles: site navigation is not an application menu).
- The current section's link has `aria-current="page"` (set by `apply-chrome.py`).
- Mobile menu toggle: `aria-label` ("Open menu"/"Close menu"), `aria-expanded`,
  `aria-controls="main-navigation"`, all kept current by `site.js`.

**Buttons:**
- All buttons MUST have descriptive `aria-label` attributes
- Icon-only buttons MUST have `aria-label` (never rely on icon alone)
- Example: `<button aria-label="Previous image">‹</button>`
- Decorative icons inside buttons should have `aria-hidden="true"`

**Interactive Elements:**
- Links that open in new tabs: `aria-label="[Description] - opens in new tab"`
- Image carousels/slideshows: `role="region"`, `aria-roledescription="carousel"`, `aria-label="[Description]"`; do not put `aria-live` on an auto-advancing slideshow
- Filter buttons: `aria-label="Filter by [category]"`, `aria-pressed="true/false"`

**Decorative Elements:**
- Purely decorative icons/images: `aria-hidden="true"`
- Example: `<span aria-hidden="true">✓</span>`

### 5. Images and Alt Text (Required)

**ALL images MUST have descriptive alt text:**

```html
<!-- Good: Descriptive alt text -->
<img src="image.jpg" alt="Mid-century modern living room in Stay Winnipeg Airbnb Winnipeg" loading="lazy">

<!-- Good: Decorative image (use empty alt) -->
<img src="decoration.jpg" alt="" role="presentation">

<!-- Bad: Missing alt text -->
<img src="image.jpg">
```

**Guidelines:**
- Alt text should be descriptive and contextual
- For hero images: Describe the scene/subject
- For content images: Describe what's shown and why it's relevant
- For decorative images: Use `alt=""` and optionally `role="presentation"`
- Never use "image of" or "picture of" - be direct
- Keep alt text concise (typically under 125 characters)

**Script-built images:** any `<img>` a script creates (the homepage slideshow) takes its alt text from the script's data (`PHOTOS` in `home.js`).

### 6. Keyboard Navigation

**All interactive elements MUST be keyboard accessible:**
- All links and buttons must be focusable with Tab key
- Focus order must be logical (top to bottom, left to right)
- Focus indicators must be visible (defined in CSS with `:focus` and `:focus-visible`)
- Skip links must work with keyboard navigation
- Mobile menu must close on Escape key press

**Focus Styles:**
- Defined in CSS using `--focus-outline` and `--focus-outline-offset` variables
- Must be visible and have sufficient contrast
- Use `:focus-visible` to show focus only for keyboard users (not mouse clicks)

### 7. Heading Hierarchy

**Proper heading structure is REQUIRED:**
- Use `<h1>` only once per page (main page title)
- Use `<h2>` for major sections
- Use `<h3>` for subsections within h2 sections
- Never skip heading levels (e.g., don't go from h1 to h3)
- Headings should be descriptive and meaningful (not just for styling)

**Example structure:**
```html
<h1>Page Title</h1>
  <h2>Major Section</h2>
    <h3>Subsection</h3>
  <h2>Another Major Section</h2>
```

### 8. Form Accessibility (When Forms Are Added)

If forms are added to the site:
- All inputs MUST have associated `<label>` elements
- Use `for` attribute on labels matching input `id`
- Or use `<label>` wrapping the input
- Required fields must be clearly indicated (visually and with `aria-required="true"`)
- Error messages must be associated with inputs using `aria-describedby`
- Form validation errors must be announced to screen readers

### 9. Color Contrast

**Text must meet WCAG AA contrast ratios:**
- Normal text (under 18pt/24px): 4.5:1 contrast ratio
- Large text (18pt+ or 14pt+ bold): 3:1 contrast ratio
- Interactive elements (links, buttons): 4.5:1 contrast ratio
- Focus indicators: Must be clearly visible

**Testing:**
- Use browser DevTools or tools like WebAIM Contrast Checker
- Test with various color vision deficiencies
- Ensure information isn't conveyed by color alone

### 10. Language Attributes

**All pages MUST specify language:**
```html
<html lang="en-CA">
```
- Helps screen readers pronounce content correctly
- Required for proper semantic HTML

### 11. Screen Reader Considerations

**Content must be accessible to screen readers:**
- Use semantic HTML (not just divs with classes)
- Provide text alternatives for all images
- Ensure all interactive elements are keyboard accessible
- Use ARIA labels when semantic HTML isn't sufficient
- Test with screen readers (NVDA, JAWS, VoiceOver)

**Common Issues to Avoid:**
- Don't use `<div>` or `<span>` for buttons - use `<button>`
- Don't use empty links (`<a href="#">`) - use buttons instead
- Don't hide content with `display: none` if it should be accessible
- Use `visually-hidden` class for screen-reader-only content

### 12. Script Accessibility

Scripts only enhance HTML that already works. When a script adds controls:
use real `<button type="button">` elements with visible text or an
`aria-label`, keep `aria-expanded`/`aria-pressed` current, never move focus
unexpectedly (the calendar keeps focus on the toolbar button pressed), and
respect `prefers-reduced-motion`.

### 13. Testing Checklist

Before publishing any page, verify:
- [ ] Skip link is present and functional
- [ ] Main content has `id="main-content"`
- [ ] All images have descriptive alt text
- [ ] All buttons have aria-labels
- [ ] Navigation has proper ARIA attributes
- [ ] Heading hierarchy is correct (h1 → h2 → h3)
- [ ] Keyboard navigation works (Tab through all interactive elements)
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA standards
- [ ] Page has `lang="en-CA"` attribute
- [ ] Test with screen reader (optional but recommended)

### 14. Accessibility Resources

**Tools for Testing:**
- WAVE (Web Accessibility Evaluation Tool) browser extension
- axe DevTools browser extension
- Lighthouse accessibility audit
- Keyboard-only navigation testing
- Screen reader testing (NVDA, JAWS, VoiceOver)

**Standards:**
- WCAG 2.1 Level AA compliance
- WAI-ARIA best practices
- Semantic HTML5 guidelines

## Pa11y Accessibility Checks

Run automated accessibility checks with `pa11y` for homepage, blog listing, and page-level edits.

### Required Commands

- Single page check:
  - `npx --yes pa11y "https://staywinnipeg.ca/<page>" --standard WCAG2AA`
- Homepage check:
  - `npx --yes pa11y "https://staywinnipeg.ca/" --standard WCAG2AA`
- Full sitemap sweep after broad changes:
  - Parse all URLs from `sitemap.xml` and run `pa11y` on each URL.
  - Save report to `pa11y-sitemap-report.json`.

### When Required

- Any changes to `index.html`, `blog.html`, `events.html`, or any `blog-*.html`.
- Any shared component/layout updates.
- Any CSS changes (`styles.css`, `blog-styles.css`, `events-styles.css`) that can affect contrast, focus, spacing, or visibility.

### Failure Handling

- Treat WCAG2AA errors as blockers.
- Prioritize fixing:
  - Color contrast
  - Duplicate IDs
  - Missing `iframe` titles
  - Missing ARIA labels and alt text
- Re-run `pa11y` on affected pages until they pass.

### Reporting

- Include:
  - Pages checked
  - Pass/fail totals
  - Failing URLs with issue counts
  - Confirmation of re-test after fixes

