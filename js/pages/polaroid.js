/* pages/polaroid.js – Menu 2 – dari CONFIG.polaroid */
function renderPolaroid() {
    const cardsHTML = CONFIG.polaroid.map((c, i) => {
        const id = i + 1;
        return `
        <div class="flip-card w-full max-w-[200px] cursor-pointer" onclick="polaroidFlip.toggle(this)">
            <div class="flip-card-inner relative w-full h-72">
                <div class="flip-card-front absolute inset-0 bg-white p-3 rounded-2xl shadow-lg border-2 border-pink-100 flex flex-col">
                    <div class="flex-1 bg-pink-50 rounded-xl overflow-hidden flex items-center justify-center border border-dashed border-pink-200 relative">
                        <img id="imgPol${id}" class="w-full h-full object-cover hidden" alt="Polaroid ${id}">
                        <div id="phPol${id}" class="text-center p-2">
                            <span class="text-3xl">${c.frontEmoji}</span>
                            <p class="text-[9px] text-pink-400 font-bold mt-1">Lihat foto</p>
                        </div>
                    </div>
                    <p class="text-[10px] font-handwritten text-pink-600 mt-2 text-center font-bold">${c.frontCaption}</p>
                    <p class="text-[8px] text-gray-400 text-center mt-1">Ketuk untuk buka pesan 💌</p>
                </div>
                <div class="flip-card-back hidden absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 p-5 rounded-2xl shadow-lg border-2 border-pink-200 flex flex-col items-center justify-center text-center">
                    <span class="text-3xl mb-3">${c.backEmoji}</span>
                    <p class="font-handwritten text-gray-700 text-base leading-relaxed">${c.backMessage}</p>
                    <p class="text-[9px] text-pink-400 mt-4">Ketuk lagi untuk tutup</p>
                </div>
            </div>
        </div>`;
    }).join('');

    return `
    <div class="space-y-6 my-auto py-4">
        <div class="text-center max-w-xl mx-auto">
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200">Surat Rahasia</span>
            <h3 class="text-3xl font-cute font-bold text-pink-600 mt-2 anim-txt-tumble">Pesan Polaroid 💌</h3>
            <p class="text-xs md:text-sm text-gray-500 anim-txt-slide">Ketuk setiap kartu untuk membuka pesan tersembunyi di baliknya.</p>
        </div>
        <div class="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto w-full py-4">
            ${cardsHTML}
        </div>
        <button onclick="router.backToMenu()" class="w-full max-w-md mx-auto bg-white/90 hover:bg-pink-50 text-pink-600 font-cute font-bold py-3.5 px-6 rounded-2xl border-2 border-pink-200 transition-all text-sm flex items-center justify-center gap-2 shadow-sm">
            🔙 Kembali ke Dashboard Utama
        </button>
    </div>
    `;
}
