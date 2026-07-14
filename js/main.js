/* ============================================================
   main.js – Entry point
   Render semua halaman, load foto dari CONFIG, pasang listeners.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('viewCover').innerHTML    = renderCover();
    document.getElementById('viewGameGate').innerHTML = renderGameGate();
    document.getElementById('viewMenu').innerHTML     = renderMenu();
    document.getElementById('viewStory').innerHTML    = renderStory();
    document.getElementById('viewPolaroid').innerHTML = renderPolaroid();
    document.getElementById('viewGallery').innerHTML  = renderGallery();
    document.getElementById('viewBucket').innerHTML   = renderBucket();
    document.getElementById('viewMusic').innerHTML    = renderMusic();

    // Load semua foto dari CONFIG.photos (assets/images/)
    imageHelper.loadAll();

    // Event listeners
    document.getElementById('musicToggleBtn')
        ?.addEventListener('click', () => audioSynth.toggle());

    document.getElementById('photoboothFrame1')
        ?.addEventListener('click', (e) => photobooth.applyStamp(e, 1));

    document.getElementById('photoboothFrame2')
        ?.addEventListener('click', (e) => photobooth.applyStamp(e, 2));
});
