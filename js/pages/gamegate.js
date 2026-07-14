/* ============================================================
   pages/gamegate.js
   Halaman 1.5 – Mini Game Gate (Balloon Pop)
   Kunci akses ke menu utama via 10 pop balon hati.
   ============================================================ */

function renderGameGate() {
    return `
    <div class="flex flex-col justify-between min-h-[80vh] space-y-6">

        <!-- Header -->
        <div class="text-center space-y-2">
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full animate-pulse">Uji Kekuatan Cinta! 🏹</span>
            <h2 class="text-3xl font-cute font-bold text-pink-600 anim-txt-tumble">Pecahkan Balon Hati 🎈</h2>
            <p class="text-xs md:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                Pecahkan 10 balon hati yang melayang untuk mengumpulkan daya cinta dan membuka segel kotak kenangan kita!
            </p>
        </div>

        <!-- Game Area -->
        <div id="gameArea"
            class="relative w-full h-[55vh] md:h-[60vh] bg-pink-50/50 rounded-3xl border-2 border-dashed border-pink-200 overflow-hidden cursor-pointer select-none shadow-inner">
            <div id="gameStartHint" class="absolute inset-0 flex flex-col items-center justify-center text-center p-4 pointer-events-none">
                <span class="text-5xl animate-bounce">💘</span>
                <p class="text-sm text-pink-400 font-bold mt-2">Ketuk balon-balon hati yang terbang di sini!</p>
            </div>
        </div>

        <!-- Progress Bar -->
        <div class="space-y-2 max-w-xl mx-auto w-full">
            <div class="flex justify-between items-center text-xs font-bold text-pink-600 px-1">
                <span id="gameProgressLabel">Kekuatan Hati: 0/10</span>
                <span id="gamePercentLabel">0%</span>
            </div>
            <div class="w-full bg-pink-100 rounded-full h-4 overflow-hidden border border-pink-200/50 shadow-inner">
                <div id="gameProgressBar" class="bg-gradient-to-r from-pink-400 to-rose-400 h-full w-[0%] transition-all duration-300"></div>
            </div>
        </div>

        <!-- Success Unlock Button (hidden until win) -->
        <div id="gameSuccessBlock" class="hidden anim-wobble-up max-w-xl mx-auto w-full">
            <button onclick="router.navigate('menu')"
                class="w-full bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white font-cute font-bold py-4 px-8 rounded-2xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all text-base flex items-center justify-center gap-2 border-b-4 border-emerald-600">
                SEGEL TERBUKA! Masuk Portal 🔓✨
            </button>
        </div>
    </div>
    `;
}
