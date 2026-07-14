/* ============================================================
   config.js  –  EDIT FILE INI UNTUK KUSTOMISASI
   Semua teks, foto, dan lagu ada di sini.
   Foto: taruh file gambar di folder assets/images/
         lalu isi nama file-nya di bawah.
   ============================================================ */

const CONFIG = {

    /* ── IDENTITAS ─────────────────────────────────────── */
    namaku  : 'Aku',       // nama pembuat
    namamu  : 'Kamu',      // nama penerima
    tanggal : '14 Juli 2025',  // tanggal anniversary / tanggal spesial

    /* ── FOTO ──────────────────────────────────────────── */
    /*  Taruh file foto di folder  assets/images/
        Isi nama file saja (misal: 'cover.jpg')
        Kosongkan string '' jika belum ada foto              */
    photos: {
        cover        : 'foto1.png',   // Foto halaman depan
        menuSelfie   : 'foto2.png',   // Foto bulat di dashboard menu
        timeline1    : 'foto3.png',   // Foto fase 1 – awal kenalan
        timeline2    : 'foto3.png',   // Foto fase 2 – mulai dekat
        timeline3    : 'foto2.png',   // Foto fase 3 – hari ini
        polaroid1    : 'foto1.png',   // Kartu polaroid 1
        polaroid2    : 'foto1.png',   // Kartu polaroid 2
        polaroid3    : 'foto2.png',   // Kartu polaroid 3
        gallery1     : 'foto3.png',   // Photobooth slot 1
        gallery2     : 'foto2.png',   // Photobooth slot 2
        musicSelfie  : 'foto1.png',   // Foto bulat di halaman musik
        bucketPhoto  : 'foto3.png',   // Foto di halaman bucket list
    },

    /* ── TEKS COVER ────────────────────────────────────── */
    cover: {
        badge   : 'Kapsul Waktu Romantis',
        title   : 'Our Pink Keepsake',
        subtitle: 'Selamat datang di kotak penyimpanan rahasia kita. Di sini, setiap tawa, foto asli, dan melodi romantis tersimpan manis selamanya. 💕',
    },

    /* ── TIMELINE / CERITA ─────────────────────────────── */
    story: [
        {
            badge   : 'Fase 1: Awal Kenalan 🌱',
            title   : '"Sapaan Canggung yang Berkesan"',
            text    : `Masih ingat betul, waktu itu kamu tiba-tiba menyapaku duluan dengan satu pesan yang singkat tapi entah kenapa bikin aku senyum-senyum sendiri sampai kemalaman. Ada sesuatu yang beda dari sapaan itu. Bukan rayuan, bukan basa-basi. Cuma… kamu yang apa adanya. Dan mungkin dari situ semuanya dimulai.`,
            phEmoji : '✨',
            phText  : 'Pasang foto masa awal di sini',
        },
        {
            badge   : 'Fase 2: Mulai Dekat 🌷',
            title   : '"Chat Tengah Malam yang Tak Pernah Selesai"',
            text    : `Percakapan kita mulai panjang, semakin panjang, dan tanpa kita sadari jam sudah menunjuk angka yang memalukan. Kita cerita tentang mimpi yang belum sempurna, ketakutan kecil yang jarang dibagi, dan hal-hal konyol yang hanya lucu kalau diceritakan ke orang yang tepat. Ternyata kamu adalah orang itu.`,
            phEmoji : '💬',
            phText  : 'Momen chat pertama kita',
        },
        {
            badge   : 'Fase 3: Hari Ini 🌸',
            title   : '"Biasa Saja, Tapi Terasa Istimewa"',
            text    : `Sekarang, hari-hari terasa beda. Bahkan hal paling biasa pun bisa jadi cerita yang lucu kalau kamu ada di sana. Aku belajar bahwa cinta bukan melulu soal momen dramatis. Cinta itu kamu yang masih di sini, hari ini, masih mau dengerin aku ngomong hal-hal yang nggak penting sekalipun.`,
            phEmoji : '🧸',
            phText  : 'Foto kita sekarang',
        },
    ],

    /* ── POLAROID ──────────────────────────────────────── */
    polaroid: [
        {
            frontCaption: 'Foto Pertama Kita',
            backMessage : 'Aku masih ingat betul betapa gugupnya aku waktu foto ini diambil. Tapi kamu tersenyum, dan semuanya terasa oke.',
            frontEmoji  : '📸',
            backEmoji   : '💌',
        },
        {
            frontCaption: 'Momen Kesukaan',
            backMessage : 'Ini salah satu momen yang selalu aku senyum kalau ingat. Terima kasih sudah menciptakannya bersama aku.',
            frontEmoji  : '🌸',
            backEmoji   : '🧸',
        },
        {
            frontCaption: 'Kenangan Manis',
            backMessage : 'Waktu itu terasa biasa saja, tapi sekarang aku sadar betapa berharganya setiap detik bersamamu.',
            frontEmoji  : '✨',
            backEmoji   : '💖',
        },
    ],

    /* ── BUCKET LIST ───────────────────────────────────── */
    bucketList: [
        { emoji: '🌅', text: 'Nonton sunrise bareng' },
        { emoji: '🎡', text: 'Pergi ke theme park' },
        { emoji: '🍜', text: 'Masak mie instan bareng jam 2 pagi' },
        { emoji: '🎬', text: 'Movie marathon seharian di kasur' },
        { emoji: '✈️', text: 'Trip dadakan ke kota baru' },
        { emoji: '🎂', text: 'Rayain ulang tahun bareng, beneran' },
        { emoji: '📸', text: 'Photo session di jalan yang sepi' },
        { emoji: '🌃', text: 'Duduk di rooftop sambil cerita sampai pagi' },
    ],

    /* ── MUSIK / YOUTUBE ───────────────────────────────── */
    /*  videoId: bagian setelah ?v= di URL YouTube
        misal: https://www.youtube.com/watch?v=abc123  →  videoId: 'abc123'
        Kosongkan string '' jika belum tahu lagunya           */
    playlist: [
    { title: 'Foto Kita Blur', artist: 'Sal Priadi', videoId: 'EcinyjC2Lf0' },
    { title: 'Judul Lagu 2',   artist: 'Artist',     videoId: 'huE1gKnm0tk' },
    { title: 'Masih',          artist: 'Eclat Story ft. Ada Band', videoId: 'PMtTmmahqVo' },
],
};
