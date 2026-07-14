function renderCover() {
    const c = CONFIG.cover;
    return `
    <div class="flex flex-col items-center justify-center my-auto space-y-8 text-center py-8">
        <div class="flex flex-col md:flex-row items-center justify-center gap-10 w-full max-w-4xl">

            <!-- Foto Cover Polaroid -->
            <div class="relative w-44 h-56 bg-white p-3 shadow-lg rounded-xl border border-pink-100/60 transform -rotate-3 hover:rotate-0 transition-transform duration-300 anim-photo-rise">
                <div class="relative w-full h-36 bg-pink-50 rounded-lg overflow-hidden flex items-center justify-center border border-dashed border-pink-200">
                    <img id="imgCoverPhoto" class="absolute w-full h-full object-cover hidden" alt="Cover">
                    <span id="phCoverPhoto" class="text-4xl">🎀</span>
                </div>
                <p class="text-[11px] font-handwritten text-pink-600 mt-3 font-bold">${c.badge} 📸</p>
                <span class="absolute -top-3 left-1/2 -translate-x-1/2 text-xl">📌</span>
            </div>

            <!-- Vinyl Disk -->
            <div class="relative">
                <div class="absolute inset-0 bg-pink-100 rounded-[2rem] transform rotate-3 shadow-inner border-2 border-pink-200"></div>
                <div id="vinylDisk" class="w-48 h-48 bg-neutral-800 rounded-full flex items-center justify-center shadow-xl spinning paused border-4 border-pink-200 relative z-10 m-3">
                    <div class="absolute inset-2 border border-neutral-700/60 rounded-full"></div>
                    <div class="absolute inset-6 border border-neutral-700/60 rounded-full"></div>
                    <div class="absolute inset-10 border border-neutral-700/60 rounded-full"></div>
                    <div class="w-16 h-16 bg-gradient-to-tr from-pink-400 to-rose-300 rounded-full flex items-center justify-center border-2 border-neutral-800">
                        <span class="text-xl animate-bounce">🍓</span>
                    </div>
                </div>
                <div id="vinylNeedle" class="absolute top-0 right-3 w-12 h-18 origin-top-left transform -rotate-12 transition-transform duration-500 pointer-events-none z-20">
                    <svg viewBox="0 0 100 150" class="w-full h-full text-pink-400 fill-current drop-shadow">
                        <rect x="10" y="0" width="8" height="90" transform="rotate(12)" />
                        <circle cx="10" cy="10" r="10" class="text-pink-300" />
                    </svg>
                </div>
            </div>
        </div>

        <div class="space-y-3 max-w-2xl">
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200 animate-wiggle inline-block">
                ${c.badge}
            </span>
            <h1 class="text-4xl md:text-5xl font-cute font-bold text-pink-600 drop-shadow-sm leading-tight anim-txt-tumble">
                ${c.title}
            </h1>
            <p class="text-gray-600 text-sm md:text-base leading-relaxed font-medium anim-txt-slide">
                ${c.subtitle}
            </p>
        </div>

        <button onclick="router.navigate('gamegate')"
            class="w-full max-w-md bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white font-cute font-bold py-4 px-8 rounded-2xl shadow-md hover:scale-[1.03] active:scale-95 transition-all text-base flex items-center justify-center gap-2 border-b-4 border-pink-600">
            <span>Buka Kotak Kejutan 🌸</span>
        </button>
    </div>
    `;
}
