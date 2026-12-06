/*
 * blog-index.js: filter and sort for the static guide grid on blog.html.
 * Every card is already in the HTML, newest first; this only hides, shows
 * and reorders them. Posts dated after the visitor's local calendar day are
 * hidden until that day, so the nightly run can schedule a post ahead.
 */
(function () {
    'use strict';

    function start() {
        var grid = document.getElementById('articles-grid');
        if (!grid) return;
        var cards = Array.prototype.slice.call(grid.querySelectorAll('.article-card'));
        var buttons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
        var select = document.getElementById('sort-select');
        var count = document.getElementById('results-count');

        var now = new Date();
        var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
        var labels = { all: 'guides', winnipeg: 'Winnipeg guides', travel: 'travel stories', hosting: 'hosting and design posts' };

        var params = new URLSearchParams(window.location.search);
        var state = {
            filter: labels[params.get('category')] ? params.get('category') : 'all',
            sort: params.get('sort') || 'date-desc'
        };
        if (select && select.querySelector('option[value="' + state.sort + '"]')) {
            select.value = state.sort;
        } else {
            state.sort = 'date-desc';
        }

        function compare(a, b) {
            var da = a.dataset.date, db = b.dataset.date;
            var ta = a.dataset.title.toLowerCase(), tb = b.dataset.title.toLowerCase();
            switch (state.sort) {
                case 'date-asc': return da < db ? -1 : da > db ? 1 : ta.localeCompare(tb);
                case 'title-asc': return ta.localeCompare(tb);
                case 'title-desc': return tb.localeCompare(ta);
                default: return da > db ? -1 : da < db ? 1 : ta.localeCompare(tb);
            }
        }

        function render(updateUrl) {
            var shown = 0;
            cards.sort(compare).forEach(function (card) {
                var visible = card.dataset.date <= today &&
                    (state.filter === 'all' || card.dataset.category === state.filter);
                card.hidden = !visible;
                if (visible) shown += 1;
                grid.appendChild(card);
            });
            buttons.forEach(function (b) {
                var on = b.dataset.filter === state.filter;
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
                b.classList.toggle('active', on);
            });
            if (count) count.textContent = shown + ' ' + labels[state.filter];
            if (updateUrl && window.history.replaceState) {
                var p = new URLSearchParams();
                if (state.filter !== 'all') p.set('category', state.filter);
                if (state.sort !== 'date-desc') p.set('sort', state.sort);
                var q = p.toString();
                window.history.replaceState(null, '', window.location.pathname + (q ? '?' + q : ''));
            }
        }

        buttons.forEach(function (b) {
            b.addEventListener('click', function () {
                state.filter = b.dataset.filter;
                render(true);
            });
        });
        if (select) {
            select.addEventListener('change', function () {
                state.sort = select.value;
                render(true);
            });
        }
        render(false);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
