/* ============================================================
   pages/gallery.js
   Menu 3 – Korean Photobooth
   Upload 2 foto + sticker stamp panel interaktif.
   ============================================================ */

function renderGallery() {
    const stickers = ['🎀','🐱','💖','🕶️','🌸','👑','🍓','🎈','✨','🧁','🦋','🌺'];

    const stickersHTML = stickers.map(s => `
        <button onclick="photobooth.selectSticker('${s}')"
            class="text-3xl p-2 bg-white hover:bg-pink-100 rounded-xl transition-all shadow-sm active:scale-90">
            ${s}
        </button>
    `).join('');

    return `
    <div class="space-y-6 my-auto py-4">
        <div class="text-center max-w-xl mx-auto">
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200">Creative Photobooth Strip</span>
            <h3 class="text-3xl font-cute font-bold text-pink-600 mt-2 anim-txt-tumble">Korean Photobooth 📸</h3>
            <p class="text-xs md:text-sm text-gray-500 anim-txt-slide">Ganti foto & hiasi dengan stiker-stiker imut secara leluasa!</p>
        </div>

        <div class="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto w-full items-start">

            <!-- Photobooth Frames -->
            <div class="w-full lg:w-2/3 bg-white p-5 rounded-3xl border-4 border-pink-100 shadow-md flex flex-col md:flex-row gap-6 max-h-[45vh] lg:max-h-[50vh] overflow-y-auto lg:overflow-visible custom-scrollbar">

                <!-- Frame 1 -->
                <div class="flex-1 flex flex-col space-y-3 anim-photo-rise">
                    <div id="photoboothFrame1" class="relative w-full h-44 bg-pink-50/50 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-dashed border-pink-200 cursor-crosshair">
                        <img id="galPhoto1" class="w-full h-full object-cover hidden" alt="Photobooth 1">
                        <span id="galPlac1" class="text-4xl">🧁</span>
                        <div id="stickerLayer1" class="absolute inset-0 pointer-events-none"></div>
                    </div>
                    <label class="bg-gradient-to-r from-pink-400 to-rose-400 text-white text-xs font-bold py-2.5 rounded-xl text-center cursor-pointer hover:scale-[1.02] active:scale-95 transition-all shadow-sm">
                        Upload Foto 1 📸
                        <input type="file" accept="image/*" onchange="photobooth.uploadPhoto(event,1)" class="hidden">
                    </label>
                </div>

                <!-- Frame 2 -->
                <div class="flex-1 flex flex-col space-y-3 anim-photo-rise" style="animation-delay:0.15s">
                    <div id="photoboothFrame2" class="relative w-full h-44 bg-amber-50/50 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-dashed border-pink-200 cursor-crosshair">
                        <img id="galPhoto2" class="w-full h-full object-cover hidden" alt="Photobooth 2">
                        <span id="galPlac2" class="text-4xl">🍿</span>
                        <div id="stickerLayer2" class="absolute inset-0 pointer-events-none"></div>
                    </div>
                    <label class="bg-gradient-to-r from-pink-400 to-rose-400 text-white text-xs font-bold py-2.5 rounded-xl text-center cursor-pointer hover:scale-[1.02] active:scale-95 transition-all shadow-sm">
                        Upload Foto 2 📸
                        <input type="file" accept="image/*" onchange="photobooth.uploadPhoto(event,2)" class="hidden">
                    </label>
                </div>
            </div>

            <!-- Sticker Panel -->
            <div class="w-full lg:w-1/3 bg-pink-50 border border-pink-100 p-5 rounded-3xl flex flex-col space-y-4 shadow-sm self-stretch justify-center">
                <p class="text-xs md:text-sm font-bold text-pink-600 uppercase text-center tracking-wider">Hiasi dengan stampel stiker:</p>
                <div class="grid grid-cols-6 gap-3 justify-items-center">
                    ${stickersHTML}
                </div>
                <p id="stickerHelpText" class="text-[10px] md:text-xs text-pink-400 text-center italic font-semibold leading-relaxed">
                    Pilih stiker, lalu klik/ketuk area foto untuk menempelkannya!<br>(Klik 2× pada stiker terpasang untuk menghapus)
                </p>
            </div>
        </div>

        <button onclick="router.backToMenu()" class="w-full max-w-md mx-auto bg-white/90 hover:bg-pink-50 text-pink-600 font-cute font-bold py-3.5 px-6 rounded-2xl border-2 border-pink-200 transition-all text-sm flex items-center justify-center gap-2 shadow-sm">
            🔙 Kembali ke Dashboard Utama
        </button>
    </div>
    `;
}
