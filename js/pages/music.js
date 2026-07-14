/* ============================================================
   pages/music.js – Menu 5 – Cozy Beats Lounge
   Dua tab: YouTube Player + Ambient Synth
   Playlist dari CONFIG.playlist
   ============================================================ */

let ytPlayer       = null;
let ytCurrentIndex = 0;
let ytReady        = false;

/* YouTube IFrame API callback – dipanggil otomatis oleh script YT */
function onYouTubeIframeAPIReady() {
    ytReady = true;
}

function renderMusic() {
    const playlist = CONFIG.playlist;

    const playlistHTML = playlist.map((song, i) => `
        <div id="ytTrack${i}" onclick="ytPlayTrack(${i})"
            class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all border-2
                   ${i === 0 ? 'border-pink-300 bg-pink-50' : 'border-transparent hover:bg-pink-50/50'}">
            <div id="ytTrackIcon${i}" class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                         ${i === 0 ? 'bg-pink-400' : 'bg-pink-100'}">
                <span class="text-xs">${i === 0 ? '▶' : (i + 1)}</span>
            </div>
            <div class="flex-1 min-w-0">
                <p class="text-sm font-bold text-gray-700 truncate">${song.title}</p>
                <p class="text-xs text-gray-400 truncate">${song.artist}</p>
            </div>
        </div>
    `).join('');

    return `
    <div class="space-y-6 my-auto py-4">
        <div class="text-center max-w-xl mx-auto">
            <span class="text-xs uppercase tracking-widest text-pink-700 font-bold bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200">Musik Kita</span>
            <h3 class="text-3xl font-cute font-bold text-pink-600 mt-2 anim-txt-tumble">Cozy Beats Lounge 🎵</h3>
            <p class="text-xs md:text-sm text-gray-500 anim-txt-slide">Lagu favorit kita + alunan ambient yang dibuat khusus.</p>
        </div>

        <!-- Tab Toggle -->
        <div class="flex gap-2 max-w-md mx-auto bg-pink-50 p-1.5 rounded-2xl border border-pink-100">
            <button id="tabYT" onclick="switchMusicTab('yt')"
                class="flex-1 py-2.5 rounded-xl text-sm font-cute font-bold transition-all bg-white text-pink-600 shadow-sm border border-pink-200">
                🎬 Lagu Kita
            </button>
            <button id="tabAmbient" onclick="switchMusicTab('ambient')"
                class="flex-1 py-2.5 rounded-xl text-sm font-cute font-bold transition-all text-pink-400 hover:bg-pink-100">
                🎹 Ambient Synth
            </button>
        </div>

        <!-- ── YouTube Tab ── -->
        <div id="panelYT" class="max-w-5xl mx-auto w-full">
            <div class="flex flex-col lg:flex-row gap-6 items-start">

                <!-- Player -->
                <div class="w-full lg:w-3/5 space-y-3">
                    <!-- Foto Sesi -->
                    <div class="relative w-full aspect-video bg-neutral-900 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-pink-100">
                        <!-- YouTube embed akan muncul di sini -->
                        <div id="ytPlayerWrapper" class="w-full h-full"></div>
                        <!-- Placeholder jika belum ada videoId -->
                        <div id="ytPlaceholder" class="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-neutral-900">
                            <span class="text-5xl mb-3">🎵</span>
                            <p class="text-white/70 text-sm font-cute">Pilih lagu dari playlist →</p>
                            <p class="text-white/40 text-xs mt-2">Isi videoId di js/config.js untuk memulai</p>
                        </div>
                    </div>

                    <!-- Controls -->
                    <div class="flex items-center justify-between bg-white/80 p-4 rounded-2xl border-2 border-pink-100 shadow-sm">
                        <div class="flex-1 min-w-0 mr-3">
                            <p id="ytNowTitle" class="text-sm font-bold text-gray-700 truncate">${playlist[0]?.title || '–'}</p>
                            <p id="ytNowArtist" class="text-xs text-gray-400 truncate">${playlist[0]?.artist || ''}</p>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="ytPrev()" class="w-9 h-9 bg-pink-100 hover:bg-pink-200 rounded-xl flex items-center justify-center text-pink-600 transition-all active:scale-90">⏮</button>
                            <button onclick="ytTogglePlay()" id="ytPlayBtn" class="w-9 h-9 bg-pink-400 hover:bg-pink-500 rounded-xl flex items-center justify-center text-white transition-all active:scale-90">▶</button>
                            <button onclick="ytNext()" class="w-9 h-9 bg-pink-100 hover:bg-pink-200 rounded-xl flex items-center justify-center text-pink-600 transition-all active:scale-90">⏭</button>
                        </div>
                    </div>
                </div>

                <!-- Playlist -->
                <div class="w-full lg:w-2/5 bg-white/80 border-2 border-pink-100 rounded-2xl p-4 shadow-sm max-h-80 overflow-y-auto custom-scrollbar space-y-1">
                    <p class="text-xs font-bold text-pink-500 uppercase tracking-wider mb-3">Playlist Kita 🎶</p>
                    ${playlistHTML}
                </div>
            </div>
        </div>

        <!-- ── Ambient Synth Tab ── -->
        <div id="panelAmbient" class="max-w-5xl mx-auto w-full hidden">
            <div class="flex flex-col lg:flex-row gap-8 items-center justify-center">

                <!-- Foto Sesi Musik -->
                <div class="relative w-40 h-40 bg-white p-2 shadow-lg rounded-full border-4 border-pink-100 overflow-hidden anim-photo-rise flex-shrink-0">
                    <img id="imgMusicSelfie" class="w-full h-full object-cover rounded-full hidden" alt="Music Session">
                    <div id="phMusicSelfie" class="w-full h-full flex flex-col items-center justify-center text-center p-2">
                        <span class="text-3xl">🎧</span>
                        <p class="text-[9px] text-pink-400 font-bold mt-1">Foto Sesi Musik</p>
                    </div>
                </div>

                <!-- Audio Controls -->
                <div class="flex-grow w-full space-y-6">
                    <div class="relative w-full h-24 bg-pink-50 rounded-2xl border-2 border-pink-100 overflow-hidden flex items-center justify-center shadow-inner">
                        <canvas id="waveCanvas" class="w-full h-full"></canvas>
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span id="waveLabel" class="text-xs uppercase font-bold tracking-widest text-pink-400 animate-pulse">ALUNAN MUSIK MENANTI</span>
                        </div>
                    </div>

                    <div class="bg-white/80 p-6 rounded-3xl border-2 border-pink-100 shadow-sm space-y-6">
                        <div class="flex items-center justify-between bg-pink-50/60 p-4 rounded-2xl border border-pink-100">
                            <div>
                                <p class="font-cute font-bold text-gray-700 text-sm">Status Instrumen</p>
                                <p id="musicStatusText" class="text-xs text-red-500 font-bold mt-0.5">Musik Berhenti</p>
                            </div>
                            <button id="musicToggleBtn"
                                class="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white font-cute font-bold py-2.5 px-6 rounded-xl shadow-md transition-all active:scale-95 text-xs border-b-4 border-pink-600">
                                Nyalakan 🎵
                            </button>
                        </div>
                        <div class="space-y-3">
                            <p class="text-xs font-bold text-pink-500 uppercase tracking-wider text-left">Pilih Suasana Melodi:</p>
                            <div class="grid grid-cols-2 gap-3">
                                <button onclick="audioSynth.setMood('cozy')" id="moodCozy"
                                    class="bg-pink-100 border-2 border-pink-400 p-3 rounded-xl text-xs font-cute font-bold text-pink-900 transition-all">
                                    🧸 Cozy Lofi
                                </button>
                                <button onclick="audioSynth.setMood('dreamy')" id="moodDreamy"
                                    class="bg-white border-2 border-pink-100 hover:bg-pink-50 p-3 rounded-xl text-xs font-cute font-bold text-gray-600 transition-all">
                                    🌌 Dreamy Synth
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <button onclick="router.backToMenu()" class="w-full max-w-md mx-auto bg-white/90 hover:bg-pink-50 text-pink-600 font-cute font-bold py-3.5 px-6 rounded-2xl border-2 border-pink-200 transition-all text-sm flex items-center justify-center gap-2 shadow-sm">
            🔙 Kembali ke Dashboard Utama
        </button>
    </div>
    `;
}

/* ── Tab switching ── */
function switchMusicTab(tab) {
    const isYT = tab === 'yt';
    document.getElementById('panelYT').classList.toggle('hidden', !isYT);
    document.getElementById('panelAmbient').classList.toggle('hidden', isYT);

    const tabYT      = document.getElementById('tabYT');
    const tabAmbient = document.getElementById('tabAmbient');

    if (isYT) {
        tabYT.className      = 'flex-1 py-2.5 rounded-xl text-sm font-cute font-bold transition-all bg-white text-pink-600 shadow-sm border border-pink-200';
        tabAmbient.className = 'flex-1 py-2.5 rounded-xl text-sm font-cute font-bold transition-all text-pink-400 hover:bg-pink-100';
    } else {
        tabAmbient.className = 'flex-1 py-2.5 rounded-xl text-sm font-cute font-bold transition-all bg-white text-pink-600 shadow-sm border border-pink-200';
        tabYT.className      = 'flex-1 py-2.5 rounded-xl text-sm font-cute font-bold transition-all text-pink-400 hover:bg-pink-100';
    }
}

/* ── YouTube Player functions ── */
function ytInitPlayer(videoId) {
    document.getElementById('ytPlaceholder').classList.add('hidden');

    if (ytPlayer) {
        ytPlayer.loadVideoById(videoId);
        return;
    }

    ytPlayer = new YT.Player('ytPlayerWrapper', {
        height: '100%',
        width:  '100%',
        videoId,
        playerVars: { autoplay: 1, rel: 0, modestbranding: 1 },
        events: {
            onStateChange: (e) => {
                const playBtn = document.getElementById('ytPlayBtn');
                if (!playBtn) return;
                playBtn.textContent = (e.data === YT.PlayerState.PLAYING) ? '⏸' : '▶';
                // Auto-next saat lagu habis
                if (e.data === YT.PlayerState.ENDED) ytNext();
            },
        },
    });
}

function ytPlayTrack(index) {
    const playlist = CONFIG.playlist;
    if (index < 0 || index >= playlist.length) return;
    const song = playlist[index];

    // Update UI track list
    playlist.forEach((_, i) => {
        const row  = document.getElementById('ytTrack' + i);
        const icon = document.getElementById('ytTrackIcon' + i);
        if (!row || !icon) return;
        const active = i === index;
        row.className  = `flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all border-2 ${active ? 'border-pink-300 bg-pink-50' : 'border-transparent hover:bg-pink-50/50'}`;
        icon.className = `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${active ? 'bg-pink-400' : 'bg-pink-100'}`;
        icon.textContent = active ? '▶' : String(i + 1);
    });

    // Update now playing
    const titleEl  = document.getElementById('ytNowTitle');
    const artistEl = document.getElementById('ytNowArtist');
    if (titleEl)  titleEl.textContent  = song.title;
    if (artistEl) artistEl.textContent = song.artist;

    ytCurrentIndex = index;

    if (!song.videoId) {
        document.getElementById('ytPlaceholder').classList.remove('hidden');
        return;
    }

    if (typeof YT === 'undefined' || !ytReady) {
        // YT belum siap, coba lagi sebentar
        setTimeout(() => ytPlayTrack(index), 500);
        return;
    }

    ytInitPlayer(song.videoId);
    audioSynth.playClickBubble();
}

function ytTogglePlay() {
    if (!ytPlayer) {
        ytPlayTrack(ytCurrentIndex);
        return;
    }
    const state = ytPlayer.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
        ytPlayer.pauseVideo();
    } else {
        ytPlayer.playVideo();
    }
}

function ytNext() {
    const next = (ytCurrentIndex + 1) % CONFIG.playlist.length;
    ytPlayTrack(next);
}

function ytPrev() {
    const prev = (ytCurrentIndex - 1 + CONFIG.playlist.length) % CONFIG.playlist.length;
    ytPlayTrack(prev);
}
