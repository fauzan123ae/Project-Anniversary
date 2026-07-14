/* ============================================================
   particles.js
   Canvas engine untuk:
   - Background floating hearts (ambient)
   - Cursor trail particles
   - triggerLoveBurst(x, y) – confetti ledakan emoji
   - Live audio waveform visualizer
   ============================================================ */

const canvas = document.getElementById('bgCanvas');
const ctx    = canvas.getContext('2d');

let bgHearts       = [];
let cursorParticles = [];

/* ---- Resize ---- */
function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

/* ---- Particle Class ---- */
class Particle {
    constructor(x, y, isTrail = false, customChar = null) {
        this.x          = x;
        this.y          = y;
        this.size       = Math.random() * (isTrail ? 14 : 10) + 6;
        this.speedY     = isTrail ? -(Math.random() * 2 + 1) : -(Math.random() * 0.8 + 0.3);
        this.speedX     = isTrail ? (Math.random() - 0.5) * 3 : Math.sin(Math.random() * Math.PI) * 0.3;
        this.opacity    = 1;
        this.customChar = customChar;
        this.color      = `hsla(${335 + Math.random() * 30}, 95%, 80%, ${this.opacity})`;
    }

    update() {
        this.y       += this.speedY;
        this.x       += this.speedX;
        this.opacity -= 0.015;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;

        if (this.customChar) {
            ctx.font = `${this.size * 1.5}px sans-serif`;
            ctx.fillText(this.customChar, this.x, this.y);
        } else {
            ctx.beginPath();
            ctx.fillStyle = this.color;
            const h = this.size * 0.3;
            ctx.moveTo(this.x, this.y + h);
            ctx.bezierCurveTo(this.x - this.size / 2, this.y - this.size / 2, this.x - this.size, this.y + this.size / 3, this.x, this.y + this.size);
            ctx.bezierCurveTo(this.x + this.size, this.y + this.size / 3, this.x + this.size / 2, this.y - this.size / 2, this.x, this.y + h);
            ctx.fill();
        }
        ctx.restore();
    }
}

/* ---- Cursor Trail ---- */
window.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.15) cursorParticles.push(new Particle(e.clientX, e.clientY, true));
});
window.addEventListener('touchmove', (e) => {
    if (Math.random() < 0.15) {
        const t = e.touches[0];
        cursorParticles.push(new Particle(t.clientX, t.clientY, true));
    }
});

/* ---- Love Burst (public API) ---- */
function triggerLoveBurst(x, y) {
    const emojis = ['💖', '🌸', '✨', '🧸', '💝', '😘', '🎈'];
    for (let i = 0; i < 25; i++) {
        const em = emojis[Math.floor(Math.random() * emojis.length)];
        cursorParticles.push(new Particle(x, y, true, em));
    }
}

/* ---- Waveform Canvas ---- */
const waveCanvas = document.getElementById('waveCanvas');
const waveCtx    = waveCanvas ? waveCanvas.getContext('2d') : null;
let wavePhase    = 0;

function drawWaveform() {
    if (!waveCanvas || !waveCtx) return;
    waveCtx.clearRect(0, 0, waveCanvas.width, waveCanvas.height);
    waveCtx.strokeStyle = '#f472b6';
    waveCtx.lineWidth   = 3;
    waveCtx.lineCap     = 'round';
    waveCtx.beginPath();

    const slices     = 40;
    const sliceWidth = waveCanvas.width / slices;
    let x = 0;

    for (let i = 0; i < slices; i++) {
        const factor = audioSynth.isPlaying
            ? (audioSynth.wavePhase > 1 ? audioSynth.wavePhase : 4) : 0;
        const y = (waveCanvas.height / 2) + Math.sin(i * 0.3 + wavePhase) * factor;
        i === 0 ? waveCtx.moveTo(x, y) : waveCtx.lineTo(x, y);
        x += sliceWidth;
    }
    waveCtx.stroke();

    if (audioSynth.isPlaying) {
        wavePhase += 0.15;
        if (audioSynth.wavePhase > 1) audioSynth.wavePhase *= 0.9;
    }
}

/* ---- Main Animation Loop ---- */
function animateBg() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Spawn ambient hearts
    if (bgHearts.length < 25) {
        bgHearts.push(new Particle(Math.random() * canvas.width, canvas.height + 20));
    }

    bgHearts.forEach((h, idx) => {
        h.y += h.speedY;
        h.x += h.speedX;
        if (h.y < -20) {
            bgHearts[idx] = new Particle(Math.random() * canvas.width, canvas.height + 20);
        } else {
            h.draw();
        }
    });

    // Cursor / burst particles
    cursorParticles.forEach((p, idx) => {
        p.update();
        p.draw();
        if (p.opacity <= 0) cursorParticles.splice(idx, 1);
    });

    drawWaveform();
    requestAnimationFrame(animateBg);
}

animateBg();
