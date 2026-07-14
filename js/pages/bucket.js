/* pages/bucket.js – Menu 4 – dari CONFIG.bucketList */
function renderBucket() {
    const itemsHTML = CONFIG.bucketList.map(item => `
        <div onclick="bucketHelper.toggle(this)"
            class="bg-white hover:bg-pink-50/50 p-4 rounded-2xl border-2 border-pink-50 shadow-sm flex items-center justify-between cursor-pointer transition-all duration-300">
            <div class="flex items-center gap-4">
                <span class="text-3xl animate-gentle">${item.emoji}</span>
                <p class="font-cute font-bold text-gray-800 text-sm md:text-base">${item.text}</p>
            </div>
            <span class="text-pink-300 text-2xl hover:scale-125 transition-transform">🤍</span>
        </div>
    `).join('');

    return `
    <div class="space-y-6 my-auto py-4">
        <div class="text-center max-w-xl mx-auto">
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200">Impian Masa Depan</span>
            <h3 class="text-3xl font-cute font-bold text-pink-600 mt-2 anim-txt-tumble">Bucket List Kita 🎯</h3>
            <p class="text-xs md:text-sm text-gray-500 anim-txt-slide">Ketuk simbol hati abu-abu untuk mencentang impian manis kita bersama.</p>
        </div>

        <div class="flex justify-center">
            <div class="relative w-56 h-40 bg-white p-3 shadow-md rounded-xl border border-pink-100/60 transform rotate-1 hover:rotate-0 transition-transform duration-300 anim-photo-drift">
                <div class="relative w-full h-full bg-pink-50 rounded-lg overflow-hidden flex items-center justify-center border border-dashed border-pink-200">
                    <img id="imgBucketPhoto" class="absolute w-full h-full object-cover hidden" alt="Bucket">
                    <div id="phBucketPhoto" class="text-center p-2 animate-pulse">
                        <span class="text-2xl">✈️</span>
                        <p class="text-[10px] text-pink-400 font-bold mt-1">Foto Impian / Destinasi</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[35vh] overflow-y-auto pr-1.5 custom-scrollbar text-left max-w-5xl mx-auto w-full">
            ${itemsHTML}
        </div>

        <button onclick="router.backToMenu()" class="w-full max-w-md mx-auto bg-white/90 hover:bg-pink-50 text-pink-600 font-cute font-bold py-3.5 px-6 rounded-2xl border-2 border-pink-200 transition-all text-sm flex items-center justify-center gap-2 shadow-sm">
            🔙 Kembali ke Dashboard Utama
        </button>
    </div>
    `;
}
