function searchMovie(title) {
    const query = encodeURIComponent(title);
    window.open(`https://www.google.com/search?q=${query}`, "_blank");
}

function watchMovie(title, year, filename, codec) {
    const params = new URLSearchParams({ title, year, file: filename });
    if (codec) params.set('codec', codec);
    window.location.href = `watchmovie.html?${params.toString()}`;
}

// URL-based playback - separate system from the file-based watchMovie() above,
// kept side by side so either one can be switched to per-movie at any time.
function watchMovieOnline(title, year, url, codec) {
    const params = new URLSearchParams({ title, year, url });
    if (codec) params.set('codec', codec);
    window.location.href = `watchonline.html?${params.toString()}`;
}

// ─── Kártyák felépítése a movies.js-ből ───────────────────────────────────────

function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
}

function buildCard(m) {
    const card = el('div', 'movie-card');

    const img = new Image();
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = 'images/' + (m.poster.includes('.') ? m.poster : m.poster + '.jpg');
    img.alt = m.title;
    card.append(img);

    const info = el('div', 'movie-info');
    const meta = el('div', 'movie-meta');
    meta.append(el('p', null, String(m.year)));
    info.append(el('h3', null, m.title), meta);

    if (Number.isInteger(m.rating) && m.rating >= 1 && m.rating <= 5) {
        const r = el('div', 'rating', '★'.repeat(m.rating) + '☆'.repeat(5 - m.rating));
        r.setAttribute('aria-label', `${m.rating} / 5`);
        meta.append(r);
    }

    const group = el('div', 'button-group');
    if (m.links) {
        m.links.forEach(l => {
            const a = el('a', 'search-btn button-link', l.label);
            a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
            group.append(a);
        });
    } else {
        const s = el('button', 'search-btn', 'A filmről');
        s.addEventListener('click', () => searchMovie(m.search || m.title));
        group.append(s);
    }
    if (m.url) {
        const w = el('button', 'watch-btn', 'Megnézem');
        w.addEventListener('click', () => watchMovieOnline(m.title, String(m.year), m.url, m.codec));
        group.append(w);
    } else if (LOCAL_FILES_ENABLED && m.file) {
        const w = el('button', 'watch-btn', 'Megnézem');
        w.addEventListener('click', () => watchMovie(m.title, m.info || String(m.year), m.file, m.codec));
        group.append(w);
    }
    info.append(group);
    card.append(info);
    return card;
}

function renderCollection() {
    const grid = document.querySelector('.movie-grid');
    const frag = document.createDocumentFragment();
    SECTIONS.forEach(sec => {
        frag.append(el('h2', 'row-title', sec.title));
        sec.rows.forEach(row => {
            const r = el('div', 'movie-row');
            row.forEach(m => r.append(buildCard(m)));
            frag.append(r);
        });
    });
    grid.insertBefore(frag, document.getElementById('noResults'));
}

// ─── Megtekintési statisztika ───────────────────────────────────────────────

function getWatchStats(sections) {
    const stats = {
        total: 0, movies: 0, series: 0,
        movies3d: 0, series3d: 0, animatedMovies: 0, animatedSeries: 0
    };

    for (const section of sections) {
        if (section.Count === false) continue;
        for (const row of section.rows) {
            for (const item of row) {
                if (item.Count === false) continue;
                const type = item.type || section.type || 'movie';

                // Minden cím pontosan egyszer növeli a végösszeget.
                stats.total++;
                switch (type) {
                    case 'series':          stats.series++; break;
                    case '3d-series':       stats.series3d++; break;
                    case 'animated-series': stats.animatedSeries++; break;
                    case '3d-movie':        stats.movies3d++; break;
                    case 'animated-movie':  stats.animatedMovies++; break;
                    default:                stats.movies++;
                }
            }
        }
    }

    // A Filmek sor mindhárom filmtípust tartalmazza.
    return stats;
}

let baseCounterText = '';

function updateFilmCounter() {
    const stats = getWatchStats(SECTIONS);
    baseCounterText = `Megnézve: ${stats.total}`;
    document.getElementById('siteTitle').textContent = baseCounterText;
    document.getElementById('statsTotal').textContent = stats.total;
    document.getElementById('statMovies').textContent = stats.movies;
    document.getElementById('statSeries').textContent = stats.series;
    document.getElementById('stat3dMovies').textContent = stats.movies3d;
    document.getElementById('stat3dSeries').textContent = stats.series3d;
    document.getElementById('statAnimatedMovies').textContent = stats.animatedMovies;
    document.getElementById('statAnimatedSeries').textContent = stats.animatedSeries;

    try { localStorage.setItem('filmCount', String(stats.total)); } catch (e) {}
}

const statsDialog = document.getElementById('statsDialog');
document.getElementById('openStats').addEventListener('click', () => {
    statsDialog.showModal();
});

// Az Escape és a bezárógomb mellett az ablakon kívüli kattintás is bezárja.
statsDialog.addEventListener('click', event => {
    if (event.target === statsDialog) statsDialog.close();
});

// ─── Search Result Counter (swaps the site title while searching) ────────────

function updateSearchCounter(query) {
    const title = document.getElementById('siteTitle');
    if (!title) return;

    if (query === '') {
        title.textContent = baseCounterText;
        return;
    }

    let visibleCount = 0;
    document.querySelectorAll('.movie-card').forEach(card => {
        if (card.style.display !== 'none') visibleCount++;
    });

    title.textContent = `Találatok - ${visibleCount}`;
}

// ─── Movie Search ─────────────────────────────────────────────────────────────

function normalizeText(str) {
    return (str || '').normalize('NFC').toLowerCase().trim();
}

function filterMovies(query) {
    const q = normalizeText(query);
    const grid = document.querySelector('.movie-grid');
    if (!grid) return;

    let anyMatchFound = false;
    let currentHeader = null;
    let headerHasVisibleRow = false;

    // A header can have MULTIPLE .movie-row blocks under it (e.g. "Kiemelt Kedvenc
    // Film Sorozatok" covers separate Avatar / American Pie / Transformers rows),
    // so we track "the header currently in effect" as we walk through the grid,
    // and only finalize its visibility once we hit the next header (or the end).
    function finalizeHeader() {
        if (currentHeader) {
            currentHeader.style.display = (q === '' || headerHasVisibleRow) ? '' : 'none';
        }
    }

    [...grid.children].forEach(child => {
        if (child.classList.contains('row-title')) {
            finalizeHeader();
            currentHeader = child;
            headerHasVisibleRow = false;
        } else if (child.classList.contains('movie-row')) {
            const headerMatches = q !== '' && currentHeader && normalizeText(currentHeader.textContent).includes(q);

            const cards = child.querySelectorAll('.movie-card');
            let rowHasVisibleCard = false;

            cards.forEach(card => {
                const cardTitle = card.querySelector('h3')?.textContent || '';
                const cardMatches = q === '' || headerMatches || normalizeText(cardTitle).includes(q);
                card.style.display = cardMatches ? '' : 'none';
                if (cardMatches) rowHasVisibleCard = true;
            });

            const showRow = q === '' || rowHasVisibleCard;
            child.style.display = showRow ? '' : 'none';
            if (showRow) headerHasVisibleRow = true;
            if (q !== '' && showRow) anyMatchFound = true;
        }
    });
    finalizeHeader();

    // No-results message
    const noResults = document.getElementById('noResults');
    if (noResults) {
        noResults.style.display = (q !== '' && !anyMatchFound) ? '' : 'none';
    }

    // Swap the site title between the counter and "Találatok"
    updateSearchCounter(q);
}

let searchTimer;
document.getElementById('movieSearch')?.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => filterMovies(e.target.value), 120);
});

// ─── Back to Top ──────────────────────────────────────────────────────────────

const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        backToTopBtn.classList.toggle('visible', window.scrollY > 400);
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ─── Init ─────────────────────────────────────────────────────────────────────

renderCollection();
updateFilmCounter();