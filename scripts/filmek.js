'use strict';

const collection = document.getElementById('collection');
const search = document.getElementById('movieSearch');
const counter = document.getElementById('filmCount');
const noResults = document.getElementById('noResults');
const backToTop = document.getElementById('backToTop');

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function searchKey(text) {
    return text.toLocaleLowerCase('hu').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function actionLink(label, href, title, external = false) {
    const link = element('a', 'button', label);
    link.href = href;
    link.setAttribute('aria-label', label + ' – ' + title);
    if (external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    }
    return link;
}

function buildCard(movie, eager) {
    const card = element('article', 'movie-card');
    const poster = new Image(400, 600);
    poster.alt = '';
    poster.loading = eager ? 'eager' : 'lazy';
    poster.decoding = 'async';
    poster.src = 'images/' + (movie.poster.includes('.') ? movie.poster : movie.poster + '.jpg');

    const info = element('div', 'movie-info');
    const meta = element('div', 'movie-meta');
    meta.append(element('span', 'year', String(movie.year)));
    if (Number.isInteger(movie.rating) && movie.rating >= 1 && movie.rating <= 5) {
        const rating = element('span', 'rating');
        const stars = element('span', '', '★'.repeat(movie.rating) + '☆'.repeat(5 - movie.rating));
        stars.setAttribute('aria-hidden', 'true');
        rating.append(stars, element('span', 'sr-only', 'Értékelés: ' + movie.rating + ' / 5'));
        meta.append(rating);
    }

    const group = element('div', 'button-group');
    if (movie.links?.length) {
        for (const link of movie.links) {
            group.append(actionLink(link.label, link.url, movie.title, true));
        }
    } else {
        const query = new URLSearchParams({ q: movie.search || movie.title });
        group.append(actionLink('A filmről', 'https://www.google.com/search?' + query, movie.title, true));
    }
    if (movie.url || (LOCAL_FILES_ENABLED && movie.file)) {
        const params = new URLSearchParams({
            title: movie.title,
            year: String(movie.url ? movie.year : (movie.info || movie.year))
        });
        params.set(movie.url ? 'url' : 'file', movie.url || movie.file);
        if (movie.codec) params.set('codec', movie.codec);
        const page = movie.url ? 'watchonline.html' : 'watchmovie.html';
        const link = actionLink('Megnézem', page + '?' + params, movie.title);
        link.classList.add('button-primary');
        group.append(link);
    }

    info.append(element('h3', '', movie.title), meta, group);
    card.append(poster, info);
    return card;
}

const sections = [];
let filmCount = 0;
let seriesCount = 0;
const fragment = document.createDocumentFragment();

for (const [sectionIndex, data] of SECTIONS.entries()) {
    const section = element('section', 'collection-section');
    section.append(element('h2', 'row-title', data.title));
    const rows = [];
    for (const [rowIndex, movies] of data.rows.entries()) {
        const row = element('div', 'movie-row');
        const cards = movies.map((movie, cardIndex) => {
            const card = buildCard(movie, sectionIndex === 0 && rowIndex === 0 && cardIndex < 2);
            row.append(card);
            if (!data.noCount) {
                if ((movie.type || data.type) === 'series') seriesCount++;
                else filmCount++;
            }
            return { card, key: searchKey(movie.title) };
        });
        rows.push({ row, cards });
        section.append(row);
    }
    sections.push({ section, key: searchKey(data.title), rows });
    fragment.append(section);
}
collection.append(fragment);

const totalText = 'Filmek: ' + filmCount + ' | Sorozatok: ' + seriesCount;
try {
    localStorage.setItem('filmCount', String(filmCount + seriesCount));
} catch {
    // Az archívum helyi tárolás nélkül is használható.
}

function filterMovies() {
    const query = searchKey(search.value);
    let matches = 0;
    for (const { section, key, rows } of sections) {
        const sectionMatches = key.includes(query);
        let sectionCount = 0;
        for (const { row, cards } of rows) {
            let rowCount = 0;
            for (const entry of cards) {
                const visible = sectionMatches || entry.key.includes(query);
                const shouldHide = !visible;
                if (entry.card.hidden !== shouldHide) entry.card.hidden = shouldHide;
                if (visible) rowCount++;
            }
            row.hidden = rowCount === 0;
            sectionCount += rowCount;
        }
        section.hidden = sectionCount === 0;
        matches += sectionCount;
    }
    noResults.hidden = !query || matches > 0;
    counter.textContent = query ? 'Találatok: ' + matches : totalText;
}

search.addEventListener('input', filterMovies);
window.addEventListener('pageshow', filterMovies);
filterMovies();

function updateTopButton() {
    backToTop.hidden = window.scrollY <= 400;
}
window.addEventListener('scroll', updateTopButton, { passive: true });
updateTopButton();
backToTop.addEventListener('click', () => {
    const heading = document.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
