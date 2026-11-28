'use strict';

const params = new URLSearchParams(location.search);
const title = params.get('title') || '';
const year = params.get('year') || '';
const screenBox = document.getElementById('screen');
const message = document.getElementById('playerMessage');
const local = document.body.dataset.player === 'local';

if (title || year) {
    document.querySelector('.movie-heading').hidden = false;
    document.getElementById('movieTitle').textContent = title;
    document.getElementById('movieYear').textContent = year;
    if (title) document.title = title + ' – Megnézett Filmek';
}

function showMessage(text) {
    message.textContent = text;
    message.hidden = false;
}

function mediaUrl() {
    const raw = params.get(local ? 'file' : 'url')?.trim();
    if (!raw) return null;
    try {
        if (local) {
            const base = new URL('filmek/', location.href);
            const url = new URL(raw, base);
            return url.href.startsWith(base.href) ? url : null;
        }
        const url = new URL(raw, location.href);
        if (url.protocol === 'https:' || url.protocol === 'http:') return url;
        // A relatív médiaútvonal a lemezen megnyitott archívumban is működik.
        const folder = new URL('.', location.href);
        if (url.protocol === 'file:' && url.href.startsWith(folder.href)) return url;
    } catch {
        // A hibás vagy hiányzó forrást az oldal olvasható üzenettel jelzi.
    }
    return null;
}

function embedUrl(url) {
    const host = url.hostname.replace(/^www\./, '');
    const path = url.pathname;
    if (host === 'videa.hu' || host.endsWith('.videa.hu')) {
        const code = url.searchParams.get('v') || path.match(/-([A-Za-z0-9]+)\/?$/)?.[1];
        if (code) return 'https://videa.hu/player?v=' + encodeURIComponent(code);
    }
    if (['youtube.com', 'm.youtube.com', 'youtu.be'].includes(host)) {
        const id = host === 'youtu.be' ? path.split('/')[1]
            : url.searchParams.get('v') || path.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
        if (id) return 'https://www.youtube.com/embed/' + encodeURIComponent(id);
    }
    if (host === 'indavideo.hu' || host.endsWith('.indavideo.hu')) {
        const id = path.match(/^\/video\/([^/]+)/)?.[1];
        if (id) return 'https://embed.indavideo.hu/player/video/' + id;
    }
    if (host === 'vimeo.com') {
        const id = path.match(/^\/(\d+)\/?$/)?.[1];
        if (id) return 'https://player.vimeo.com/video/' + id;
    }
    if (host === 'dailymotion.com' || host === 'dai.ly') {
        const id = (host === 'dai.ly' ? path.match(/^\/([^/_]+)/) : path.match(/^\/video\/([^/_]+)/))?.[1];
        if (id) return 'https://www.dailymotion.com/embed/video/' + encodeURIComponent(id);
    }
    return url.href;
}

function showEmbed(url) {
    const frame = document.createElement('iframe');
    frame.title = title || 'Filmlejátszó';
    frame.allow = 'autoplay; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.src = embedUrl(url);
    screenBox.append(frame);

    const link = document.createElement('a');
    link.textContent = 'Megnyitás a videó oldalán';
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'source-link';
    screenBox.after(link);
}

function addShortcuts(video) {
    document.addEventListener('keydown', event => {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
            event.target.closest('a, button, input, textarea, select, [contenteditable="true"], [role="slider"]')) return;

        switch (event.key.toLowerCase()) {
            case ' ':
                if (video.paused) video.play().catch(() => {});
                else video.pause();
                break;
            case 'f':
                if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                else if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
                else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
                break;
            case 'arrowleft':
            case 'arrowright':
                if (Number.isFinite(video.duration)) {
                    const offset = event.key === 'ArrowLeft' ? -5 : 5;
                    video.currentTime = Math.min(video.duration, Math.max(0, video.currentTime + offset));
                }
                break;
            case 'arrowup':
            case 'arrowdown':
                video.volume = Math.max(0, Math.min(1, video.volume + (event.key === 'ArrowUp' ? .1 : -.1)));
                break;
            case 'm':
                video.muted = !video.muted;
                break;
            default:
                return;
        }
        event.preventDefault();
    });
}

// Video.js csak a natívan nem támogatott HLS lejátszáshoz töltődik be.
function loadHls(video, url) {
    const base = 'https://vjs.zencdn.net/8.6.1/';
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = base + 'video-js.css';
    document.head.append(style);

    const script = document.createElement('script');
    script.src = base + 'video.min.js';
    script.onload = () => {
        video.classList.add('video-js');
        const player = window.videojs(video, {
            controls: true, preload: 'metadata', playsinline: true,
            sources: [{ src: url.href, type: 'application/x-mpegURL' }]
        });
        player.on('error', () => showMessage('A videófolyamot nem sikerült betölteni.'));
    };
    script.onerror = () => showMessage('A HLS-lejátszó betöltéséhez internetkapcsolat szükséges.');
    document.head.append(script);
}

function showVideo(url, extension) {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', title || 'Filmlejátszó');
    screenBox.append(video);
    addShortcuts(video);

    if (params.get('codec') === 'hevc' && !video.canPlayType('video/mp4; codecs="hvc1"') &&
        !video.canPlayType('video/mp4; codecs="hev1"')) {
        showMessage('Előfordulhat, hogy ez a böngésző nem támogatja a film HEVC (H.265) kódolását.');
    }
    if (extension === 'm3u8' && !video.canPlayType('application/vnd.apple.mpegurl')) {
        loadHls(video, url);
    } else {
        video.addEventListener('error', () => showMessage('A film nem játszható le. Ellenőrizd a forrást és a videó formátumát.'));
        video.src = url.href;
    }
}

const url = mediaUrl();
if (url) {
    const extension = url.pathname.split('.').pop().toLowerCase();
    screenBox.hidden = false;
    if (local || ['mp4', 'webm', 'ogg', 'ogv', 'm3u8', 'm4v', 'mov'].includes(extension)) {
        showVideo(url, extension);
    } else {
        showEmbed(url);
    }
} else {
    showMessage('Nincs lejátszható videóforrás. Válassz filmet a gyűjteményből.');
}
