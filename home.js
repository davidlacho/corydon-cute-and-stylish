/*
 * home.js: the homepage's three interactive pieces, in plain JavaScript.
 * The page is complete HTML without it (first photo, all text, all tables).
 *   1. Photo slideshow: crossfades through the house photos. Only the current,
 *      next and previous photos are fetched. Pauses on hover, focus, when off
 *      screen, and never auto-advances under prefers-reduced-motion.
 *   2. Reviews row: renders the 30 most recent reviews from the plain-JSON
 *      #guest-reviews-data block into a scroll-snapping row.
 *   3. Map: loads Leaflet from unpkg only when the map scrolls into view.
 */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* WebP variants sit beside each JPG as <name>-800w.webp and -1200w.webp.
       HERO_SIZES must match imagesizes on the preload link in index.html. */
    var HERO_SIZES = '(max-width: 960px) 100vw, 55vw';
    var PHOTOS = [
        ['00001', 'The front of the house on Ruskin Row, a mid-century bungalow under tall trees'],
        ['00002', 'Mid-century modern living room in the house in Crescentwood'],
        ['00003', 'Kitchen with vintage touches in the Winnipeg rental'],
        ['00004', 'Bedroom with retro furniture near Corydon Avenue'],
        ['00005', 'Bathroom in the three-bedroom Winnipeg house'],
        ['00006', 'Dining area with mid-century furniture'],
        ['00007', 'Bedroom in the Crescentwood house'],
        ['00008', 'Living space with vintage decor'],
        ['00009', 'The fully equipped kitchen'],
        ['00010', 'A quiet bedroom in the mid-century house'],
        ['00011', 'Living area in the Crescentwood house'],
        ['00012', 'Interior details of the Winnipeg rental'],
        ['00013', 'A corner with vintage furniture'],
        ['00014', 'Rooms furnished in mid-century style'],
        ['00015', 'Interior of the three-bedroom house'],
        ['00016', 'Mid-century design details'],
        ['00017', 'A guest bedroom'],
        ['00018', 'A furnished room in the house'],
        ['00019', 'Mid-century details in the Winnipeg house'],
        ['00020', 'Living space near Corydon Avenue'],
        ['00021', 'Interior of the Crescentwood house'],
        ['00022', 'A furnished room in the Winnipeg rental'],
        ['00027', 'Mid-century charm in the house'],
        ['00028', 'A decorated room in the house'],
        ['00030', 'A room in the Winnipeg rental']
    ];

    function src(id, w) {
        return '/images/2025-10-09-5-Ruskin-Row-' + id + '-' + w + 'w.webp';
    }

    function ready(fn) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
        else fn();
    }

    ready(function () {
        initSlideshow();
        initReviews();
        initMap();
    });

    /* ---------- 1. Slideshow ---------- */
    function initSlideshow() {
        var root = document.getElementById('slideshow');
        if (!root) return;
        var frame = root.querySelector('.slideshow__frame');
        var first = frame.querySelector('img');

        // Photo 1 stays first (it is preloaded); the rest are shuffled.
        var rest = PHOTOS.slice(1);
        for (var i = rest.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = rest[i]; rest[i] = rest[j]; rest[j] = tmp;
        }
        var photos = [PHOTOS[0]].concat(rest);
        var imgs = [first];
        var index = 0;
        var timer = null;
        var paused = false;
        var visible = true;

        var bar = document.createElement('div');
        bar.className = 'slideshow__bar';
        bar.innerHTML =
            '<span class="slideshow__count"></span>' +
            '<span class="slideshow__buttons">' +
            '<button type="button" class="slideshow__btn" data-dir="-1" aria-label="Previous photo">Prev</button>' +
            '<button type="button" class="slideshow__btn" data-dir="1" aria-label="Next photo">Next</button>' +
            '</span>';
        root.appendChild(bar);
        var counter = bar.querySelector('.slideshow__count');

        function imgFor(n) {
            if (imgs[n]) return imgs[n];
            var img = document.createElement('img');
            img.className = 'slideshow__img';
            img.width = 1200;
            img.height = 800;
            img.decoding = 'async';
            img.sizes = HERO_SIZES;
            img.srcset = src(photos[n][0], 800) + ' 800w, ' + src(photos[n][0], 1200) + ' 1200w';
            img.src = src(photos[n][0], 1200);
            img.alt = photos[n][1];
            frame.appendChild(img);
            imgs[n] = img;
            return img;
        }

        function show(n) {
            var total = photos.length;
            n = (n + total) % total;
            var next = imgFor(n);
            imgs.forEach(function (img) { if (img) img.classList.toggle('is-active', img === next); });
            index = n;
            counter.textContent = 'Photo ' + (n + 1) + ' of ' + total;
            imgFor((n + 1) % total);
            imgFor((n - 1 + total) % total);
        }

        function schedule() {
            window.clearTimeout(timer);
            if (reduceMotion || paused || !visible) return;
            timer = window.setTimeout(function () { show(index + 1); schedule(); }, 6000);
        }

        bar.addEventListener('click', function (e) {
            var b = e.target.closest('button[data-dir]');
            if (!b) return;
            show(index + Number(b.dataset.dir));
            schedule();
        });
        root.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                show(index + (e.key === 'ArrowRight' ? 1 : -1));
                schedule();
            }
        });
        root.addEventListener('mouseenter', function () { paused = true; schedule(); });
        root.addEventListener('mouseleave', function () { paused = false; schedule(); });
        root.addEventListener('focusin', function () { paused = true; schedule(); });
        root.addEventListener('focusout', function () { paused = false; schedule(); });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                schedule();
            }).observe(root);
        }
        document.addEventListener('visibilitychange', function () {
            visible = !document.hidden;
            schedule();
        });

        // Wait for the first photo before fetching neighbours, so they never
        // compete with the largest paint.
        function start() { show(0); schedule(); }
        if (first.complete) start();
        else first.addEventListener('load', start, { once: true });
    }

    /* ---------- 2. Reviews ---------- */
    function initReviews() {
        var row = document.getElementById('reviews-row');
        var data = document.getElementById('guest-reviews-data');
        if (!row || !data) return;
        var parsed;
        try { parsed = JSON.parse(data.textContent); } catch (e) { return; }
        var reviews = (parsed.review || [])
            .filter(function (r) { return Number(r.reviewRating && r.reviewRating.ratingValue) >= 5; })
            .sort(function (a, b) { return (b.datePublished || '').localeCompare(a.datePublished || ''); })
            .slice(0, 30);

        var fmt = function (iso) {
            var d = new Date(iso + 'T12:00:00');
            return isNaN(d) ? iso : d.toLocaleDateString('en-CA', { month: 'long', year: 'numeric' });
        };

        var frag = document.createDocumentFragment();
        reviews.forEach(function (r) {
            var fig = document.createElement('figure');
            fig.className = 'review';
            var q = document.createElement('blockquote');
            q.textContent = r.reviewBody || '';
            var cap = document.createElement('figcaption');
            var name = document.createElement('strong');
            name.textContent = (r.author && r.author.name) || 'Guest';
            cap.appendChild(name);
            cap.appendChild(document.createTextNode(fmt(r.datePublished || '')));
            fig.appendChild(q);
            fig.appendChild(cap);
            frag.appendChild(fig);
        });
        row.appendChild(frag);

        var buttons = Array.prototype.slice.call(document.querySelectorAll('.reviews-btn'));
        function update() {
            var max = row.scrollWidth - row.clientWidth - 2;
            buttons.forEach(function (b) {
                b.hidden = false;
                b.disabled = b.dataset.dir === '-1' ? row.scrollLeft <= 2 : row.scrollLeft >= max;
            });
        }
        buttons.forEach(function (b) {
            b.addEventListener('click', function () {
                var card = row.querySelector('.review');
                var step = card ? card.getBoundingClientRect().width + 24 : row.clientWidth;
                row.scrollBy({ left: Number(b.dataset.dir) * step, behavior: reduceMotion ? 'auto' : 'smooth' });
            });
        });
        row.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
        window.addEventListener('resize', update);
        update();
    }

    /* ---------- 3. Map ---------- */
    function initMap() {
        var el = document.getElementById('location-map');
        if (!el || !('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
            if (!entries[0].isIntersecting) return;
            io.disconnect();
            var css = document.createElement('link');
            css.rel = 'stylesheet';
            css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
            css.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
            css.crossOrigin = '';
            document.head.appendChild(css);
            var js = document.createElement('script');
            js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            js.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
            js.crossOrigin = '';
            js.onload = draw;
            document.body.appendChild(js);
        }, { rootMargin: '200px' });
        io.observe(el);

        function draw() {
            if (typeof window.L === 'undefined') return;
            var L = window.L;
            // Map centre is Enderton (Peanut) Park, beside the house.
            var here = [49.87275, -97.16177];
            var map = L.map(el, { scrollWheelZoom: false }).setView(here, 15);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom: 19
            }).addTo(map);
            var icon = L.divIcon({
                className: 'custom-airbnb-marker',
                html: '<div class="airbnb-marker-pin"></div>',
                iconSize: [30, 30],
                iconAnchor: [15, 30]
            });
            L.marker(here, { icon: icon, title: 'Stay Winnipeg', alt: 'Stay Winnipeg' }).addTo(map);
            L.circle(here, { color: '#26564F', weight: 1, fillColor: '#26564F', fillOpacity: 0.08, radius: 500 }).addTo(map);
            window.setTimeout(function () { map.invalidateSize(); }, 200);
        }
    }
})();
