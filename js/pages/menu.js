/* ============================================================
   pages/menu.js
   Halaman 2 – Main Menu / Dashboard
   Grid navigasi ke 5 sub-menu + tombol kunci kembali ke cover.
   ============================================================ */

function renderMenu() {
    const menuCards = [
        { target: 'story',   emoji: '📖', label: 'Kilas Balik',      title: 'Cerita Perasaan' },
        { target: 'polaroid',emoji: '💌', label: 'Surat Rahasia',    title: 'Pesan Polaroid'  },
        { target: 'gallery', emoji: '📸', label: 'Interactive Strip', title: 'Korean Photobooth' },
        { target: 'bucket',  emoji: '🎯', label: 'Impian Kita',      title: 'Bucket List Kita' },
    ];

    const cardHTML = menuCards.map(c => `
        <button onclick="router.navigate('${c.target}')"
            class="bg-white/90 hover:bg-pink-50 border-2 border-pink-100 p-6 rounded-[2rem] shadow-md hover:shadow-lg hover:scale-[1.03] transition-all duration-300 flex flex-col items-center text-center gap-3 group">
            <span class="text-4xl group-hover:scale-110 transition-transform">${c.emoji}</span>
            <div>
                <p class="text-[10px] text-pink-700 uppercase font-bold tracking-wider">${c.label}</p>
                <p class="font-cute font-bold text-gray-700 text-sm mt-1">${c.title}</p>
            </div>
        </button>
    `).join('');

    return `
    <div class="space-y-8 my-auto py-4">

        <!-- Selfie Avatar -->
        <div class="flex justify-center">
            <div class="relative w-36 h-36 bg-white p-2.5 rounded-full shadow-xl border-4 border-pink-100 overflow-hidden anim-photo-rise group">
                <img id="imgMenuSelfie" class="w-full h-full object-cover rounded-full hidden" alt="Selfie">
                <div id="phMenuSelfie" class="w-full h-full flex flex-col items-center justify-center text-center">
                    <span class="text-3xl animate-pulse">🧸</span>
                    <p class="text-[9px] text-pink-400 font-bold">Pasang Selfie Kita</p>
                </div>
                <input type="file" accept="image/*" onchange="imageHelper.handleUpload(event,'imgMenuSelfie','phMenuSelfie')" class="absolute inset-0 opacity-0 cursor-pointer">
            </div>
        </div>

        <!-- Headline -->
        <div class="text-center relative max-w-xl mx-auto">
            <div class="absolute -top-4 -left-4 text-3xl animate-bounce">🎈</div>
            <div class="absolute -top-4 -right-4 text-3xl animate-gentle">✨</div>
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200">Main Portal</span>
            <h2 class="text-3xl md:text-4xl font-cute font-bold text-pink-600 mt-3 anim-txt-tumble">Daftar Isi Hati 🗺️</h2>
            <p class="text-sm text-gray-500 anim-txt-slide" style="animation-delay:0.2s">Pilih ruangan memori yang mau kamu intip hari ini.</p>
        </div>

        <!-- Menu Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto w-full">
            ${cardHTML}
        </div>

        <!-- Music Banner -->
        <div class="max-w-5xl mx-auto w-full pt-2">
            <button onclick="router.navigate('music')"
                class="w-full bg-gradient-to-r from-pink-400 via-rose-400 to-amber-200 hover:from-pink-500 hover:to-rose-500 hover:scale-[1.01] text-white p-6 rounded-[2rem] shadow-md transition-all duration-300 flex flex-col sm:flex-row items-center justify-between px-8 gap-4 border-b-4 border-pink-600">
                <div class="flex items-center gap-4 text-center sm:text-left">
                    <span class="text-4xl animate-bounce">🎵</span>
                    <div class="text-left">
                        <p class="text-[10px] text-pink-100 uppercase font-bold tracking-widest">Cozy Beats Lounge</p>
                        <p class="font-cute font-bold text-white text-base md:text-lg">Alunan Musik Latar</p>
                    </div>
                </div>
                <span class="text-xs font-bold bg-white/20 border border-white/40 px-5 py-2 rounded-full hover:bg-white/30 transition-colors">Atur Lagu 🎧</span>
            </button>
        </div>

        <!-- Lock Button -->
        <div class="text-center pt-4">
            <button onclick="router.navigate('cover')" class="text-xs md:text-sm font-semibold text-pink-400 hover:text-pink-600 transition-colors">
                🔒 Kunci & Tutup Kotak Memori
            </button>
        </div>
    </div>
    `;
}
