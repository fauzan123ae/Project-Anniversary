/* ============================================================
   game.js
   lovePopGame – Balloon-pop mini game (GameGate page).
   Spawn floating heart balloons, pop them, track score.
   On 10 pops → unlock the main menu portal.
   ============================================================ */

const lovePopGame = {
    score:         0,
    requiredScore: 10,
    spawnInterval: null,
    active:        false,
    bubbles:       [],

    init() {
        this.score   = 0;
        this.active  = true;
        this.bubbles = [];
        this.updateUI();

        const gameArea = document.getElementById('gameArea');
        gameArea.innerHTML = `
            <div id="gameStartHint" class="absolute inset-0 flex flex-col items-center justify-center text-center p-4 pointer-events-none transition-opacity duration-300">
                <span class="text-5xl animate-bounce">💘</span>
                <p class="text-sm text-pink-400 font-bold mt-2">Ketuk balon-balon hati yang terbang di sini!</p>
            </div>
        `;
        document.getElementById('gameSuccessBlock').classList.add('hidden');

        if (this.spawnInterval) clearInterval(this.spawnInterval);
        this.spawnInterval = setInterval(() => {
            if (this.active && this.score < this.requiredScore) this.createBalloon();
        }, 800);

        this.loop();
    },

    createBalloon() {
        const gameArea  = document.getElementById('gameArea');
        const areaWidth = gameArea.clientWidth;

        const balloon   = document.createElement('div');
        const startX    = Math.random() * (areaWidth - 60) + 20;
        const speed     = Math.random() * 1.5 + 1.0;
        const swingRange = Math.random() * 35 + 20;
        const swingSpeed = Math.random() * 0.05 + 0.02;

        balloon.className = 'absolute text-4xl select-none transition-transform duration-100 ease-out flex items-center justify-center active:scale-75 z-20';
        balloon.style.left   = `${startX}px`;
        balloon.style.bottom = '-50px';
        balloon.style.cursor = 'pointer';

        const icons = ['❤️', '💖', '💝', '🌸', '🎈', '💕', '🍓'];
        balloon.innerText = icons[Math.floor(Math.random() * icons.length)];

        const handlePop = (e) => { e.stopPropagation(); this.popBalloon(balloon, e); };
        balloon.addEventListener('mousedown', handlePop);
        balloon.addEventListener('touchstart', handlePop);

        gameArea.appendChild(balloon);
        this.bubbles.push({ element: balloon, x: startX, y: -50, speed, swingRange, swingSpeed, angle: Math.random() * Math.PI });

        const hint = document.getElementById('gameStartHint');
        if (hint) hint.classList.add('opacity-0');
    },

    popBalloon(element, event) {
        const idx = this.bubbles.findIndex(b => b.element === element);
        if (idx !== -1) this.bubbles.splice(idx, 1);

        const x = event.clientX || (event.touches ? event.touches[0].clientX : window.innerWidth / 2);
        const y = event.clientY || (event.touches ? event.touches[0].clientY : window.innerHeight / 2);

        triggerLoveBurst(x, y);
        audioSynth.playSparkleChime();
        element.remove();

        this.score++;
        this.updateUI();
        if (this.score >= this.requiredScore) this.win();
    },

    updateUI() {
        const pct = Math.min(100, Math.floor((this.score / this.requiredScore) * 100));
        document.getElementById('gameProgressLabel').innerText = `Kekuatan Hati: ${this.score}/${this.requiredScore}`;
        document.getElementById('gamePercentLabel').innerText  = `${pct}%`;
        document.getElementById('gameProgressBar').style.width = `${pct}%`;
    },

    loop() {
        if (!this.active) return;
        const gameAreaHeight = document.getElementById('gameArea').clientHeight;

        this.bubbles.forEach((b, idx) => {
            b.y     += b.speed;
            b.angle += b.swingSpeed;
            const curX = b.x + Math.sin(b.angle) * b.swingRange;
            b.element.style.transform = `translate3d(${curX - b.x}px, ${-b.y}px, 0)`;

            if (b.y > gameAreaHeight + 60) {
                b.element.remove();
                this.bubbles.splice(idx, 1);
            }
        });

        if (this.score < this.requiredScore) requestAnimationFrame(() => this.loop());
    },

    win() {
        this.active = false;
        if (this.spawnInterval) clearInterval(this.spawnInterval);
        this.bubbles.forEach(b => b.element.remove());
        this.bubbles = [];

        audioSynth.playSuccess();
        const rect = document.getElementById('appContainer').getBoundingClientRect();
        for (let i = 0; i < 3; i++) {
            setTimeout(() => triggerLoveBurst(rect.left + rect.width / 2, rect.top + rect.height / 3), i * 300);
        }
        document.getElementById('gameSuccessBlock').classList.remove('hidden');
    },
};
