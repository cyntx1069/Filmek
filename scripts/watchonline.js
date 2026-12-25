// ─── URL Parameters ───────────────────────────────────────────────────────────
const urlParams  = new URLSearchParams(window.location.search);
const movieTitle = urlParams.get('title');
const movieURL   = urlParams.get('url');
const codecHint  = urlParams.get('codec'); // 'hevc' or null

// ─── Browser Codec Warning (native <video> mode only) ─────────────────────────

function checkHEVCSupport() {
    const testVideo = document.createElement('video');
    const supported = testVideo.canPlayType('video/mp4; codecs="hvc1"') ||
                      testVideo.canPlayType('video/mp4; codecs="hev1"');
    if (!supported) {
        const banner = document.createElement('div');
        banner.style.cssText = `
            background: rgba(255,180,0,0.15);
            border: 1px solid rgba(255,180,0,0.5);
            border-radius: 10px;
            padding: 14px 18px;
            margin-bottom: 20px;
            color: #fff;
            font-size: 14px;
            line-height: 1.6;
        `;
        banner.innerHTML = `<strong>⚠️ HEVC (H.265) nem támogatott</strong><br>` +
            `A böngésződ nem támogatja a HEVC kodeket. ` +
            `Próbálj Safari-t (macOS/iOS), vagy Chrome 107+-t dedikált GPU-val.`;
        document.querySelector('.player-wrapper').prepend(banner);
    }
}

// ─── Is this a direct, playable media file? ───────────────────────────────────
// mp4/webm/ogg/m3u8 links can go straight into a native <video> tag. Anything
// else (a normal webpage URL from a video-hosting site) can't - those need an
// <iframe> pointed at that site's own player instead.

function isDirectVideoFile(url) {
    const clean = url.split('?')[0].split('#')[0];
    const ext = clean.split('.').pop().toLowerCase();
    return ['mp4', 'webm', 'ogv', 'ogg', 'm3u8'].includes(ext);
}

function inferVideoType(url, codec) {
    const clean = url.split('?')[0].split('#')[0];
    const ext = clean.split('.').pop().toLowerCase();

    switch (ext) {
        case 'm3u8':
            return 'application/x-mpegURL';
        case 'webm':
            return 'video/webm';
        case 'ogv':
        case 'ogg':
            return 'video/ogg';
        case 'mp4':
        default:
            return codec === 'hevc'
                ? 'video/mp4; codecs="hvc1"'
                : 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';
    }
}

// ─── Known video-hosting sites → their iframe player endpoint ────────────────
// Add more providers here as needed; anything not listed falls back to trying
// the given URL directly in an iframe (works for sites that allow hotlinking
// their page, fails for sites that block embedding via X-Frame-Options).

function getEmbedUrl(rawUrl) {
    let u;
    try {
        u = new URL(rawUrl);
    } catch (e) {
        return rawUrl; // not a full URL - just try it as-is
    }
    const host = u.hostname.replace(/^www\./, '');

    // Videa.hu - the video code is either a ?v= param or the trailing
    // hyphen-separated segment of the page's URL slug.
    if (host === 'videa.hu' || host.endsWith('.videa.hu')) {
        let code = u.searchParams.get('v');
        if (!code) {
            const m = u.pathname.match(/-([A-Za-z0-9]+)\/?$/);
            if (m) code = m[1];
        }
        if (code) return `https://videa.hu/player?v=${code}`;
    }

    // YouTube
    if (host === 'youtube.com' || host === 'youtu.be') {
        let id = u.searchParams.get('v');
        if (!id && host === 'youtu.be') id = u.pathname.slice(1);
        if (!id) {
            const m = u.pathname.match(/\/embed\/([^/?]+)/);
            if (m) id = m[1];
        }
        if (id) return `https://www.youtube.com/embed/${id}`;
    }

    // Indavideo
    if (host.endsWith('indavideo.hu')) {
        const m = u.pathname.match(/\/video\/([^/]+)/);
        if (m) return `https://embed.indavideo.hu/player/video/${m[1]}`;
    }

    // Vimeo
    if (host === 'vimeo.com') {
        const m = u.pathname.match(/\/(\d+)/);
        if (m) return `https://player.vimeo.com/video/${m[1]}`;
    }

    // Dailymotion
    if (host === 'dailymotion.com' || host === 'dai.ly') {
        const m = u.pathname.match(/\/video\/([^_/]+)/) || u.pathname.match(/^\/([^_/]+)/);
        if (m) return `https://www.dailymotion.com/embed/video/${m[1]}`;
    }

    // Unknown provider - try the page URL directly as a last resort.
    return rawUrl;
}

// ─── Native <video> (video.js) setup - only used for direct file links ───────

function setupNativePlayer(url, codec) {
    const videoSource = document.getElementById('videoSource');
    videoSource.src  = url;
    videoSource.type = inferVideoType(url, codec);

    if (codec === 'hevc') checkHEVCSupport();

    const player = videojs('videoPlayer', {
        controls: true,
        autoplay: false,
        preload: 'auto',
        fluid: true,
        aspectRatio: '16:9',
        html5: {
            nativeVideoTracks: true,
            nativeAudioTracks: true,
            nativeTextTracks: true
        },
        controlBar: {
            children: [
                'playToggle',
                'volumePanel',
                'progressControl',
                'currentTimeDisplay',
                'timeDivider',
                'durationDisplay',
                'fullscreenToggle'
            ]
        }
    });

    document.addEventListener('keydown', (e) => {
        switch (e.key) {
            case ' ':
                e.preventDefault();
                player.paused() ? player.play() : player.pause();
                break;
            case 'f': case 'F':
                player.isFullscreen() ? player.exitFullscreen() : player.requestFullscreen();
                break;
            case 'ArrowLeft':
                player.currentTime(player.currentTime() - 5);
                break;
            case 'ArrowRight':
                player.currentTime(player.currentTime() + 5);
                break;
            case 'ArrowUp':
                e.preventDefault();
                player.volume(Math.min(1, player.volume() + 0.1));
                break;
            case 'ArrowDown':
                e.preventDefault();
                player.volume(Math.max(0, player.volume() - 0.1));
                break;
            case 'm': case 'M':
                player.muted(!player.muted());
                break;
        }
    });

    window.addEventListener('beforeunload', () => {
        if (player) player.dispose();
    });
}

// ─── Iframe embed setup - used for page links from video-hosting sites ───────
// Some hosts (Videa included) render their own title bar and controls inside
// the iframe on top of the video, which makes the whole block taller than a
// plain 16:9 video. The iframe always stays full width (matching the rest of
// the page), but its height is capped to whatever vertical space is actually
// left on screen so the bottom controls don't get pushed past the viewport -
// the embedded player letterboxes itself inside that box, same as any
// responsive video embed does when given a non-16:9 container.

function setupIframePlayer(embedUrl) {
    const container = document.querySelector('.video-container');
    container.innerHTML = '';

    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.allow = 'autoplay; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.style.cssText = 'display: block; width: 100%; height: 100%; border: 0;';
    container.appendChild(iframe);

    function fitIframe() {
        const width = container.clientWidth;
        // Leave a little breathing room below the player so its own controls
        // never end up sitting right against (or past) the bottom of the screen.
        const availableHeight = window.innerHeight - container.getBoundingClientRect().top - 24;

        let height = width * 9 / 16;
        if (availableHeight > 0 && height > availableHeight) {
            height = availableHeight;
        }

        iframe.style.height = `${height}px`;
    }

    fitIframe();
    window.addEventListener('resize', fitIframe);
}

// ─── Entry Point ───────────────────────────────────────────────────────────────

if (movieURL) {
    if (isDirectVideoFile(movieURL)) {
        setupNativePlayer(movieURL, codecHint);
    } else {
        setupIframePlayer(getEmbedUrl(movieURL));
    }
}