// ─── URL Parameters ───────────────────────────────────────────────────────────
const urlParams = new URLSearchParams(window.location.search);
const movieTitle = urlParams.get('title');
const movieYear  = urlParams.get('year');
const movieFile  = urlParams.get('file');
const codecHint  = urlParams.get('codec'); // 'hevc' or null

if (movieTitle) document.getElementById('movieTitle').textContent = movieTitle;
if (movieYear)  document.getElementById('movieYear').textContent  = movieYear;

// ─── Browser Codec Warning ────────────────────────────────────────────────────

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

// ─── Set Video Source ─────────────────────────────────────────────────────────

const videoSource = document.getElementById('videoSource');

if (movieFile) {
    videoSource.src  = `filmek/${movieFile}`;
    videoSource.type = codecHint === 'hevc'
        ? 'video/mp4; codecs="hvc1"'
        : 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';

    if (codecHint === 'hevc') checkHEVCSupport();
}

// ─── Video.js Player ──────────────────────────────────────────────────────────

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

// ─── Keyboard Shortcuts ───────────────────────────────────────────────────────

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

// ─── Cleanup ──────────────────────────────────────────────────────────────────

window.addEventListener('beforeunload', () => {
    if (player) player.dispose();
});