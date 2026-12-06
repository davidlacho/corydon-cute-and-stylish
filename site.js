/*
 * site.js: the only script every page loads. Plain JavaScript, no framework.
 * Every page is complete HTML without it; this file only adds analytics,
 * the mobile menu and the scroll reveal.
 */
(function () {
    'use strict';

    var doc = document.documentElement;
    doc.classList.remove('no-js');
    doc.classList.add('js');

    /* Google Analytics (GA4). Guarded so a page that also has an inline
       snippet does not count a page view twice. */
    (function initAnalytics() {
        var id = 'G-70X1LQFQ5R';
        var src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
        if (!document.querySelector('script[src="' + src + '"]')) {
            var s = document.createElement('script');
            s.async = true;
            s.src = src;
            document.head.appendChild(s);
        }
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        if (!window.__swGaInitialized) {
            window.gtag('js', new Date());
            window.gtag('config', id);
            window.__swGaInitialized = true;
        }
    })();

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function ready(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn);
        } else {
            fn();
        }
    }

    ready(function () {
        initMenu();
        initHeaderState();
        initReveal();
    });

    /* Mobile menu: a drawer from the right. Escape, the overlay, a link click
       and a resize past the breakpoint all close it, and focus goes back to
       the toggle. */
    function initMenu() {
        var toggle = document.querySelector('.mobile-menu-toggle');
        var menu = document.getElementById('main-navigation');
        var overlay = document.querySelector('.nav-overlay');
        if (!toggle || !menu) return;

        function setOpen(open, returnFocus) {
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            menu.classList.toggle('active', open);
            if (overlay) overlay.classList.toggle('active', open);
            document.body.classList.toggle('menu-open', open);
            if (open) {
                var first = menu.querySelector('a');
                if (first) first.focus({ preventScroll: true });
            } else if (returnFocus) {
                toggle.focus({ preventScroll: true });
            }
        }

        toggle.addEventListener('click', function () {
            setOpen(toggle.getAttribute('aria-expanded') !== 'true', true);
        });
        if (overlay) overlay.addEventListener('click', function () { setOpen(false, true); });
        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) setOpen(false, false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setOpen(false, true);
        });
        window.matchMedia('(min-width: 961px)').addEventListener('change', function (mq) {
            if (mq.matches) setOpen(false, false);
        });
    }

    /* A hairline under the header appears once the page has scrolled. */
    function initHeaderState() {
        var header = document.querySelector('.site-header');
        if (!header) return;
        var ticking = false;
        function update() {
            header.classList.toggle('scrolled', window.scrollY > 8);
            ticking = false;
        }
        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }, { passive: true });
        update();
    }

    /* Scroll reveal. Elements marked data-reveal fade up once, the first time
       they enter the viewport. Siblings in the same group stagger by 40 ms,
       capped so a long grid never makes the reader wait. Content is visible
       without JavaScript because the hidden state only applies under .js. */
    function initReveal() {
        var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
        if (!items.length) return;
        if (!('IntersectionObserver' in window)) {
            items.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            var batch = entries.filter(function (e) { return e.isIntersecting; });
            batch.forEach(function (entry, i) {
                var el = entry.target;
                if (!reduceMotion.matches) {
                    el.style.transitionDelay = Math.min(i * 40, 200) + 'ms';
                }
                el.classList.add('is-visible');
                observer.unobserve(el);
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        items.forEach(function (el) { observer.observe(el); });
        window.SW_REVEAL = observer;
    }
})();
