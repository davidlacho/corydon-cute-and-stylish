/*
 * site.js: the only script every page loads. Plain JavaScript, no framework.
 * Every page is complete HTML without it; this file only adds the consent
 * banner, consent-gated analytics, the mobile menu and the scroll reveal.
 */
(function () {
    'use strict';

    var doc = document.documentElement;
    doc.classList.remove('no-js');
    doc.classList.add('js');

    /* Consent and Google Analytics (GA4).
       Analytics is opt-in. Google Consent Mode v2 defaults every storage type
       to "denied", and gtag.js is not even requested until the visitor
       presses Accept, so nothing reaches Google and no cookie is set before
       consent. The choice is kept in localStorage under CONSENT_KEY (a
       strictly necessary record, not a cookie). A Global Privacy Control
       signal counts as a refusal and the banner is not shown. The footer's
       "Cookie settings" button reopens the banner; withdrawing consent
       deletes the GA cookies and reloads so the loaded tag is gone.
       book-now.html and reviews-now.html read the same key inline. */
    var GA_ID = 'G-70X1LQFQ5R';
    var GA_SRC = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    var CONSENT_KEY = 'sw-consent';
    var CONSENT_VERSION = 1;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
        wait_for_update: 500
    });

    function readConsent() {
        try {
            var saved = JSON.parse(window.localStorage.getItem(CONSENT_KEY));
            if (saved && saved.v === CONSENT_VERSION &&
                (saved.choice === 'granted' || saved.choice === 'denied')) {
                return saved.choice;
            }
        } catch (e) { /* storage blocked or corrupt: treat as no choice */ }
        return null;
    }

    function saveConsent(choice) {
        try {
            window.localStorage.setItem(CONSENT_KEY, JSON.stringify({
                v: CONSENT_VERSION, choice: choice, ts: new Date().toISOString()
            }));
        } catch (e) { /* the choice then lasts for this page view only */ }
    }

    function gpcOn() {
        return navigator.globalPrivacyControl === true;
    }

    function loadAnalytics() {
        if (window.__swGaInitialized) return;
        window.__swGaInitialized = true;
        window.gtag('consent', 'update', { analytics_storage: 'granted' });
        window.gtag('js', new Date());
        window.gtag('config', GA_ID);
        var s = document.createElement('script');
        s.async = true;
        s.src = GA_SRC;
        document.head.appendChild(s);
    }

    function clearAnalyticsCookies() {
        var host = window.location.hostname;
        var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
        document.cookie.split(';').forEach(function (part) {
            var name = part.split('=')[0].trim();
            if (name !== '_ga' && name.indexOf('_ga_') !== 0 && name !== '_gid' && name !== '_gat') return;
            domains.forEach(function (d) {
                document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' +
                    (d ? '; domain=' + d : '');
            });
        });
    }

    function setConsent(choice) {
        if (choice === 'granted' && gpcOn()) choice = 'denied';
        var before = readConsent();
        saveConsent(choice);
        if (choice === 'granted') {
            loadAnalytics();
        } else {
            window.gtag('consent', 'update', { analytics_storage: 'denied' });
            clearAnalyticsCookies();
            if (before === 'granted' || window.__swGaInitialized) {
                window.location.reload();
            }
        }
    }

    var initialConsent = readConsent();
    if (initialConsent === 'granted' && !gpcOn()) {
        loadAnalytics();
    } else if (initialConsent === 'granted' && gpcOn()) {
        saveConsent('denied');
        clearAnalyticsCookies();
    }

    var banner = null;

    function closeBanner() {
        if (!banner) return;
        banner.hidden = true;
        doc.classList.remove('consent-pending');
    }

    function openBanner() {
        if (!banner) banner = buildBanner();
        var current = readConsent();
        var status = banner.querySelector('.consent-banner__status');
        var accept = banner.querySelector('[data-consent="granted"]');
        accept.hidden = gpcOn();
        status.textContent = gpcOn()
            ? 'Your browser sends a Global Privacy Control signal, so analytics stay off on this site.'
            : current === 'granted' ? 'Current choice: analytics allowed.'
            : current === 'denied' ? 'Current choice: analytics refused.' : '';
        status.hidden = !status.textContent;
        banner.hidden = false;
        doc.classList.add('consent-pending');
    }

    function buildBanner() {
        var el = document.createElement('section');
        el.className = 'consent-banner';
        el.setAttribute('aria-labelledby', 'consent-banner-title');
        el.hidden = true;
        el.innerHTML =
            '<div class="consent-banner__inner">' +
                '<div class="consent-banner__text">' +
                    '<p class="consent-banner__title" id="consent-banner-title">Analytics cookies</p>' +
                    '<p>With your permission we use Google Analytics to count page views and see which guides are read. It sets cookies and sends data to Google. Nothing is loaded unless you accept, and the site works the same either way. ' +
                    '<a href="/privacy.html#cookies">Privacy policy</a></p>' +
                    '<p class="consent-banner__status" hidden></p>' +
                '</div>' +
                '<div class="consent-banner__actions">' +
                    '<button type="button" class="btn btn--on-dark" data-consent="denied">Reject</button>' +
                    '<button type="button" class="btn btn--on-dark" data-consent="granted">Accept</button>' +
                '</div>' +
            '</div>';
        el.addEventListener('click', function (event) {
            var button = event.target.closest('[data-consent]');
            if (!button) return;
            var returnTo = el.__returnFocus;
            setConsent(button.getAttribute('data-consent'));
            closeBanner();
            if (returnTo && document.contains(returnTo)) returnTo.focus();
        });
        var skip = document.querySelector('.skip-link');
        if (skip && skip.nextSibling) {
            skip.parentNode.insertBefore(el, skip.nextSibling);
        } else {
            document.body.insertBefore(el, document.body.firstChild);
        }
        return el;
    }

    /* Public hook for the footer button and for testing in the console. */
    window.swConsent = {
        get: readConsent,
        set: function (choice) { setConsent(choice); closeBanner(); },
        open: openBanner
    };

    function initConsent() {
        document.addEventListener('click', function (event) {
            var opener = event.target.closest('[data-consent-open]');
            if (!opener) return;
            openBanner();
            banner.__returnFocus = opener;
            var first = banner.querySelector('[data-consent]');
            if (first) first.focus();
        });
        if (readConsent() === null && !gpcOn()) {
            openBanner();
        } else if (readConsent() === null && gpcOn()) {
            saveConsent('denied');
        }
    }

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function ready(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn);
        } else {
            fn();
        }
    }

    ready(function () {
        initConsent();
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
