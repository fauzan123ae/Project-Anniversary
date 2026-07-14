/* ============================================================
   router.js
   SPA router sederhana berbasis show/hide per view.
   Mengelola animasi transisi halaman & lifecycle game.
   ============================================================ */

const router = {
    views: ['Cover', 'GameGate', 'Menu', 'Story', 'Polaroid', 'Gallery', 'Bucket', 'Music'],

    navigate(target) {
        audioSynth.playClickBubble();

        this.views.forEach(view => {
            const el = document.getElementById(`view${view}`);
            if (!el) return;

            if (view.toLowerCase() === target.toLowerCase()) {
                el.classList.remove('hidden');

                // Reset animasi sebelum diputar ulang
                el.classList.remove('anim-pop', 'anim-swivel', 'anim-wobble-up');
                void el.offsetWidth; // force reflow

                if (['story', 'bucket'].includes(target.toLowerCase())) {
                    el.classList.add('anim-swivel');
                } else if (['menu', 'gallery'].includes(target.toLowerCase())) {
                    el.classList.add('anim-wobble-up');
                } else {
                    el.classList.add('anim-pop');
                }

                // Confetti burst saat berpindah halaman
                const rect = document.getElementById('appContainer').getBoundingClientRect();
                triggerLoveBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
            } else {
                el.classList.add('hidden');
            }
        });

        // Lifecycle – game hanya aktif di viewGameGate
        if (target.toLowerCase() === 'gamegate') {
            lovePopGame.init();
        } else {
            lovePopGame.active = false;
            if (lovePopGame.spawnInterval) clearInterval(lovePopGame.spawnInterval);
        }
    },

    backToMenu() {
        this.navigate('menu');
    },
};
