/* ============================================================
   helpers.js
   Helper reusable – foto sekarang dibaca dari CONFIG.photos
   (file lokal di assets/images/) bukan upload runtime.
   ============================================================ */

/* ── Util: build path foto dari config ── */
function photoSrc(filename) {
    if (!filename) return null;
    return 'assets/images/' + filename;
}

/* ── Apply foto ke elemen img ── */
function applyPhoto(imgId, phId, src) {
    const img = document.getElementById(imgId);
    const ph  = document.getElementById(phId);
    if (!img || !src) return;
    img.src = src;
    img.classList.remove('hidden');
    if (ph) ph.classList.add('hidden');
}

/* ── Load semua foto dari CONFIG setelah render ── */
const imageHelper = {
    loadAll() {
        const p = CONFIG.photos;
        applyPhoto('imgCoverPhoto',   'phCoverPhoto',   photoSrc(p.cover));
        applyPhoto('imgMenuSelfie',   'phMenuSelfie',   photoSrc(p.menuSelfie));
        applyPhoto('imgMusicSelfie',  'phMusicSelfie',  photoSrc(p.musicSelfie));
        applyPhoto('imgBucketPhoto',  'phBucketPhoto',  photoSrc(p.bucketPhoto));
        applyPhoto('imgTimeline1',    'phTimeline1',    photoSrc(p.timeline1));
        applyPhoto('imgTimeline2',    'phTimeline2',    photoSrc(p.timeline2));
        applyPhoto('imgTimeline3',    'phTimeline3',    photoSrc(p.timeline3));
        applyPhoto('imgPol1',         'phPol1',         photoSrc(p.polaroid1));
        applyPhoto('imgPol2',         'phPol2',         photoSrc(p.polaroid2));
        applyPhoto('imgPol3',         'phPol3',         photoSrc(p.polaroid3));
        applyPhoto('galPhoto1',       'galPlac1',       photoSrc(p.gallery1));
        applyPhoto('galPhoto2',       'galPlac2',       photoSrc(p.gallery2));
    },
};

/* ── Bucket List Toggle ── */
const bucketHelper = {
    toggle(element) {
        const icon      = element.querySelector('span:last-child');
        const isChecked = icon.innerText === '❤️';
        if (!isChecked) {
            icon.innerText = '❤️';
            icon.classList.remove('text-pink-300');
            icon.classList.add('text-pink-600', 'scale-125', 'animate-love-beat');
            element.classList.add('bg-pink-50/50');
            audioSynth.playSparkleChime();
            const b = icon.getBoundingClientRect();
            triggerLoveBurst(b.left + 10, b.top + 10);
        } else {
            icon.innerText = '🤍';
            icon.classList.remove('text-pink-600', 'scale-125', 'animate-love-beat');
            icon.classList.add('text-pink-300');
            element.classList.remove('bg-pink-50/50');
            audioSynth.playClickBubble();
        }
    },
};

/* ── Photobooth Sticker Stamp ── */
const photobooth = {
    selectedSticker: null,

    selectSticker(sticker) {
        audioSynth.playClickBubble();
        this.selectedSticker = sticker;
        const helpText = document.getElementById('stickerHelpText');
        if (helpText) {
            helpText.innerText = `Stiker [ ${sticker} ] Dipilih! Sekarang ketuk pada foto di atas.`;
            helpText.className = 'text-xs text-pink-600 font-bold text-center animate-bounce leading-relaxed';
        }
    },

    applyStamp(event, frameIndex) {
        if (!this.selectedSticker) return;
        const frame = document.getElementById('photoboothFrame' + frameIndex);
        const layer = document.getElementById('stickerLayer' + frameIndex);
        const rect  = frame.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const stamp = document.createElement('div');
        stamp.className  = 'deco-sticker text-4xl select-none absolute pointer-events-auto z-30';
        stamp.innerText  = this.selectedSticker;
        stamp.style.left = `${x - 20}px`;
        stamp.style.top  = `${y - 20}px`;
        stamp.style.transform = `rotate(${(Math.random() - 0.5) * 30}deg)`;
        stamp.addEventListener('dblclick', () => { audioSynth.playClickBubble(); stamp.remove(); });
        layer.appendChild(stamp);
        audioSynth.playSparkleChime();
        triggerLoveBurst(event.clientX, event.clientY);
    },
};

/* ── Polaroid Flip Card ── */
const polaroidFlip = {
    toggle(cardElement) {
        const inner = cardElement.querySelector('.flip-card-inner');
        const back  = cardElement.querySelector('.flip-card-back');
        const b     = cardElement.getBoundingClientRect();
        if (!inner.classList.contains('flipped')) {
            inner.classList.add('flipped');
            back.classList.remove('hidden');
            audioSynth.playSparkleChime();
            triggerLoveBurst(b.left + b.width / 2, b.top + b.height / 2);
        } else {
            inner.classList.remove('flipped');
            setTimeout(() => back.classList.add('hidden'), 200);
            audioSynth.playClickBubble();
        }
    },
};
