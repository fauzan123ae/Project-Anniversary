/* ============================================================
   audio.js
   AmbientSynth – Web Audio API engine untuk:
   - Ambient lofi chord loop (Cozy / Dreamy)
   - Live waveform visualizer
   - SFX: click bubble, sparkle chime, success fanfare
   ============================================================ */

class AmbientSynth {
    constructor() {
        this.audioCtx   = null;
        this.isPlaying  = false;
        this.intervalId = null;
        this.currentMood = 'cozy';
        this.wavePhase  = 0;
        this.chordIndex = 0;

        this.chords = {
            cozy: [
                [261.63, 329.63, 392.00, 493.88], // Cmaj7
                [349.23, 440.00, 523.25, 659.25], // Fmaj7
                [392.00, 493.88, 587.33, 739.99], // G
                [440.00, 523.25, 659.25, 880.00], // Am
            ],
            dreamy: [
                [293.66, 369.99, 440.00, 554.37], // Dmaj7
                [329.63, 415.30, 493.88, 622.25], // Emaj7
                [440.00, 523.25, 659.25, 880.00], // Am
                [349.23, 440.00, 523.25, 659.25], // Fmaj7
            ],
        };
    }

    init() {
        if (!this.audioCtx) {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    /* ---- Playback Control ---- */
    start() {
        this.init();
        if (this.isPlaying) return;
        this.isPlaying = true;
        this.audioCtx.resume();

        this._syncMusicUI(true);

        let beatCount = 0;
        this.intervalId = setInterval(() => {
            this.playChordStep(beatCount);
            beatCount = (beatCount + 1) % 4;
            this.wavePhase = Math.random() * 20 + 10;
        }, 1000);
    }

    stop() {
        this.isPlaying = false;
        if (this.intervalId) clearInterval(this.intervalId);
        this._syncMusicUI(false);
    }

    toggle() {
        this.isPlaying ? this.stop() : this.start();
    }

    /* ---- Mood Selector ---- */
    setMood(mood) {
        this.currentMood = mood;

        const cozy  = document.getElementById('moodCozy');
        const dreamy = document.getElementById('moodDreamy');
        if (!cozy || !dreamy) return;

        const activeClass  = mood === 'cozy'
            ? 'bg-pink-100 border-2 border-pink-400 p-3 rounded-xl text-xs font-cute font-bold text-pink-900 transition-all'
            : 'bg-rose-100 border-2 border-rose-400 p-3 rounded-xl text-xs font-cute font-bold text-rose-900 transition-all';
        const inactiveClass = 'bg-white border-2 border-pink-100 hover:bg-pink-50 p-3 rounded-xl text-xs font-cute font-bold text-gray-600 transition-all';

        cozy.className  = mood === 'cozy'  ? activeClass : inactiveClass;
        dreamy.className = mood === 'dreamy' ? activeClass : inactiveClass;

        if (this.isPlaying) this.playTransitionSound();
    }

    /* ---- Chord Engine ---- */
    playChordStep(step) {
        const chord = this.chords[this.currentMood][this.chordIndex];

        if (step === 0) {
            this._osc(chord[0] / 2, 'sine', 1.8, 0.08);
            chord.forEach((note, i) => {
                setTimeout(() => {
                    this._osc(note, this.currentMood === 'cozy' ? 'triangle' : 'sine', 1.4, 0.04);
                }, i * 150);
            });
        } else if (step === 2) {
            const highNote = chord[Math.floor(Math.random() * chord.length)] * 2;
            this._osc(highNote, 'sine', 0.8, 0.02);
        }

        if (step === 3) {
            this.chordIndex = (this.chordIndex + 1) % this.chords[this.currentMood].length;
        }
    }

    /* ---- SFX ---- */
    playTransitionSound() {
        [523.25, 659.25, 783.99].forEach((freq, i) => {
            setTimeout(() => this._osc(freq, 'sine', 0.4, 0.04), i * 100);
        });
    }

    playClickBubble() {
        this.init();
        if (!this.audioCtx) return;
        const now = this.audioCtx.currentTime;
        const osc  = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain); gain.connect(this.audioCtx.destination);
        osc.start(); osc.stop(now + 0.1);
    }

    playSparkleChime() {
        this.init();
        if (!this.audioCtx) return;
        [1046.50, 1318.51, 1567.98].forEach((freq, i) => {
            setTimeout(() => this._osc(freq, 'sine', 0.3, 0.04), i * 80);
        });
    }

    playSuccess() {
        this.init();
        if (!this.audioCtx) return;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
            setTimeout(() => this._osc(freq, 'sine', 0.4, 0.05), i * 100);
        });
    }

    /* ---- Private ---- */
    _osc(freq, type, duration, volume) {
        if (!this.isPlaying && type !== 'sine') return; // Allow SFX even when stopped
        const osc  = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);
        osc.connect(gain); gain.connect(this.audioCtx.destination);
        osc.start(); osc.stop(this.audioCtx.currentTime + duration);
    }

    _syncMusicUI(playing) {
        const statusEl  = document.getElementById('musicStatusText');
        const toggleBtn = document.getElementById('musicToggleBtn');
        const waveLabel = document.getElementById('waveLabel');
        const vinyl     = document.getElementById('vinylDisk');
        const needle    = document.getElementById('vinylNeedle');

        if (playing) {
            if (statusEl)  { statusEl.innerText = 'Sedang Memainkan Musik... 💖'; statusEl.className = 'text-xs text-emerald-500 font-bold'; }
            if (toggleBtn) toggleBtn.innerText = 'Matikan ⏸️';
            if (waveLabel) waveLabel.innerText = 'AUDIO AKTIF ⚡';
            if (vinyl)  vinyl.classList.remove('paused');
            if (needle) needle.style.transform = 'rotate(15deg)';
        } else {
            if (statusEl)  { statusEl.innerText = 'Musik Berhenti'; statusEl.className = 'text-xs text-red-500 font-bold'; }
            if (toggleBtn) toggleBtn.innerText = 'Nyalakan 🎵';
            if (waveLabel) waveLabel.innerText = 'ALUNAN MUSIK MENANTI';
            if (vinyl)  vinyl.classList.add('paused');
            if (needle) needle.style.transform = 'rotate(-12deg)';
        }
    }
}

// Singleton – diakses global oleh semua module lain
const audioSynth = new AmbientSynth();
