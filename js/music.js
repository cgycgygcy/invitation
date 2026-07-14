// 氛围音乐播放控件 - 《零距离的思念》
// 优先播放本地音频文件 assets/music.mp3（用户放入《零距离的思念》）
// 文件不存在时，使用 Web Audio API 合成风格相近的浪漫旋律作为兜底

let audioElement = null;
let audioCtx = null;
let gainNode = null;
let isPlaying = false;
let useFallback = false;
let melodyTimer = null;

// ===== 兜底旋律（风格接近《零距离的思念》的抒情流行风） =====
// 基于 a 小调 / C 大调，柔和下行的思念感旋律线
const fallbackMelody = [
    { freq: 440.00, dur: 0.6 },  // A4
    { freq: 392.00, dur: 0.4 },  // G4
    { freq: 349.23, dur: 0.8 },  // F4
    { freq: 329.63, dur: 0.4 },  // E4
    { freq: 293.66, dur: 0.6 },  // D4
    { freq: 261.63, dur: 1.0 },  // C4
    { freq: 293.66, dur: 0.4 },  // D4
    { freq: 329.63, dur: 0.6 },  // E4
    { freq: 392.00, dur: 0.4 },  // G4
    { freq: 440.00, dur: 0.8 },  // A4
    { freq: 523.25, dur: 0.6 },  // C5
    { freq: 440.00, dur: 0.4 },  // A4
    { freq: 392.00, dur: 0.8 },  // G4
    { freq: 329.63, dur: 1.2 },  // E4
];

let melodyIndex = 0;

function initFallbackAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    gainNode = audioCtx.createGain();
    gainNode.gain.value = 0.12;
    gainNode.connect(audioCtx.destination);
}

function playFallbackNote() {
    if (!isPlaying || !audioCtx) return;

    const note = fallbackMelody[melodyIndex % fallbackMelody.length];
    melodyIndex++;

    const now = audioCtx.currentTime;

    // 主旋律 - 钢琴音色（sine + 轻微 harmonic）
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.value = note.freq;
    osc2.type = 'triangle';
    osc2.frequency.value = note.freq * 2;

    noteGain.gain.setValueAtTime(0, now);
    noteGain.gain.linearRampToValueAtTime(0.25, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + note.dur);

    const osc2Gain = audioCtx.createGain();
    osc2Gain.gain.value = 0.08;

    osc.connect(noteGain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(noteGain);
    noteGain.connect(gainNode);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + note.dur);
    osc2.stop(now + note.dur);

    // 低音和弦伴奏
    const bassOsc = audioCtx.createOscillator();
    const bassGain = audioCtx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.value = note.freq / 2;
    bassGain.gain.setValueAtTime(0, now);
    bassGain.gain.linearRampToValueAtTime(0.1, now + 0.1);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + note.dur * 1.5);
    bassOsc.connect(bassGain);
    bassGain.connect(gainNode);
    bassOsc.start(now);
    bassOsc.stop(now + note.dur * 1.5);
}

function startFallbackMelody() {
    playFallbackNote();
    const note = fallbackMelody[melodyIndex % fallbackMelody.length];
    melodyTimer = setTimeout(() => {
        startFallbackMelody();
    }, note.dur * 1000 * 0.9);
}

function stopFallbackMelody() {
    if (melodyTimer) {
        clearTimeout(melodyTimer);
        melodyTimer = null;
    }
}

// ===== 主控件 =====
export function initMusicControl() {
    const control = document.createElement('div');
    control.className = 'music-control';
    control.innerHTML = `
        <button class="music-btn" id="musicBtn" title="播放/暂停《零距离的思念》">
            <i class="ri-music-2-line" id="musicIcon"></i>
        </button>
        <div class="music-info" id="musicInfo" style="display: none;">
            <div class="music-wave">
                <span></span><span></span><span></span><span></span>
            </div>
            <span class="text-xs text-gray-500 ml-1" id="musicTitle">零距离的思念</span>
        </div>
    `;
    document.body.appendChild(control);

    const btn = document.getElementById('musicBtn');
    const icon = document.getElementById('musicIcon');
    const info = document.getElementById('musicInfo');

    // 尝试加载本地音频文件
    audioElement = new Audio('assets/music.mp3');
    audioElement.loop = true;        // 循环播放
    audioElement.volume = 0.5;
    audioElement.preload = 'auto';

    let fileLoaded = false;

    audioElement.addEventListener('canplaythrough', () => {
        fileLoaded = true;
        useFallback = false;
        console.log('《零距离的思念》加载成功，准备播放');
    });

    audioElement.addEventListener('error', () => {
        fileLoaded = false;
        useFallback = true;
        console.log('未找到 assets/music.mp3，将使用合成旋律');
    });

    // 主动探测文件是否存在
    fetch('assets/music.mp3', { method: 'HEAD' })
        .then(res => {
            if (res.ok) {
                fileLoaded = true;
                useFallback = false;
            } else {
                useFallback = true;
            }
        })
        .catch(() => {
            useFallback = true;
        });

    function startPlayback() {
        if (isPlaying) return;
        if (!useFallback && fileLoaded) {
            audioElement.play().then(() => {
                isPlaying = true;
                btn.classList.add('playing');
                icon.className = 'ri-volume-up-line';
                info.style.display = 'flex';
                info.style.alignItems = 'center';
            }).catch(() => {
                useFallback = true;
                startFallback();
            });
        } else {
            startFallback();
        }
    }

    function startFallback() {
        initFallbackAudio();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        isPlaying = true;
        btn.classList.add('playing');
        icon.className = 'ri-volume-up-line';
        info.style.display = 'flex';
        info.style.alignItems = 'center';
        startFallbackMelody();
    }

    // ===== 自动播放：监听首次用户交互触发 =====
    // 浏览器自动播放策略要求必须有用户交互才能播放音频
    let autoplayStarted = false;
    function tryAutoplay() {
        if (autoplayStarted) return;
        autoplayStarted = true;
        startPlayback();
    }

    // 监听多种首次交互方式
    const autoplayEvents = ['click', 'touchstart', 'keydown', 'pointerdown'];
    autoplayEvents.forEach(evt => {
        document.addEventListener(evt, tryAutoplay, { once: true, passive: true });
    });

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        // 取消其他自动播放监听，避免重复触发
        autoplayEvents.forEach(evt => {
            document.removeEventListener(evt, tryAutoplay);
        });

        if (!isPlaying) {
            startPlayback();
        } else {
            // 暂停
            isPlaying = false;
            btn.classList.remove('playing');
            icon.className = 'ri-music-2-line';
            info.style.display = 'none';

            if (!useFallback && fileLoaded) {
                audioElement.pause();
            } else {
                stopFallbackMelody();
            }
        }
    });

    // loop=true 时 ended 不会触发，此监听仅在非循环情况下作兜底保护
    audioElement.addEventListener('ended', () => {
        if (!audioElement.loop) {
            isPlaying = false;
            btn.classList.remove('playing');
            icon.className = 'ri-music-2-line';
            info.style.display = 'none';
        }
    });
}
