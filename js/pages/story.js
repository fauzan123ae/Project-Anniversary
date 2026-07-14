/* pages/story.js – Menu 1 – Timeline dari CONFIG.story */
function renderStory() {
    const timelineHTML = CONFIG.story.map((p, i) => `
        <div class="relative md:pl-16 space-y-3 ${i % 2 === 0 ? 'anim-photo-drift' : 'anim-photo-rise'}" style="animation-delay:${i * 0.15}s">
            <div class="absolute left-4 top-2 w-4 h-4 bg-pink-400 rounded-full ring-4 ring-pink-100 hidden md:block"></div>
            <div class="bg-white/80 border border-pink-100 p-6 rounded-3xl shadow-sm space-y-4">
                <span class="text-[10px] md:text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full border border-pink-100">${p.badge}</span>
                <h4 class="font-cute font-bold text-gray-800 text-base md:text-lg">${p.title}</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div class="relative w-full h-44 bg-pink-50/50 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-dashed border-pink-200">
                        <img id="imgTimeline${i+1}" class="absolute w-full h-full object-cover hidden" alt="Timeline ${i+1}">
                        <div id="phTimeline${i+1}" class="text-center p-3">
                            <span class="text-2xl inline-block">${p.phEmoji}</span>
                            <p class="text-xs text-pink-400 font-semibold mt-1">${p.phText}</p>
                        </div>
                    </div>
                    <p class="text-xs md:text-sm text-gray-600 leading-relaxed font-handwritten text-lg">${p.text}</p>
                </div>
            </div>
        </div>
    `).join('');

    return `
    <div class="space-y-8 my-auto py-4">
        <div class="text-center max-w-xl mx-auto">
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200">Cerita Kita</span>
            <h3 class="text-3xl font-cute font-bold text-pink-600 mt-2 anim-txt-tumble">Perjalanan Rasa 🌱</h3>
            <p class="text-xs md:text-sm text-gray-500 anim-txt-slide">Setiap fase punya ceritanya sendiri.</p>
        </div>
        <div class="relative max-w-3xl mx-auto w-full space-y-8">
            <div class="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-200 via-pink-300 to-transparent hidden md:block"></div>
            ${timelineHTML}
        </div>
        <button onclick="router.backToMenu()" class="w-full max-w-md mx-auto bg-white/90 hover:bg-pink-50 text-pink-600 font-cute font-bold py-3.5 px-6 rounded-2xl border-2 border-pink-200 transition-all text-sm flex items-center justify-center gap-2 shadow-sm">
            🔙 Kembali ke Dashboard Utama
        </button>
    </div>
    `;
}
