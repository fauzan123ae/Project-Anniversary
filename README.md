# 🌸 Our Pink Keepsake – Anniversary Memory Box

Aplikasi web interaktif berbasis HTML/CSS/JS murni. Buka `index.html` langsung di browser, atau deploy ke Vercel.

---

## 📁 Struktur Proyek

```
anniversary-box/
├── index.html
├── js/
│   ├── config.js          ← ✏️  EDIT INI UNTUK KUSTOMISASI
│   ├── helpers.js
│   ├── audio.js
│   ├── particles.js
│   ├── game.js
│   ├── router.js
│   ├── main.js
│   └── pages/
│       ├── cover.js
│       ├── gamegate.js
│       ├── menu.js
│       ├── story.js
│       ├── polaroid.js
│       ├── gallery.js
│       ├── bucket.js
│       └── music.js
├── css/
│   ├── animations.css
│   └── components.css
└── assets/
    └── images/            ← 📸  TARUH SEMUA FOTO DI SINI
```

---

## ✏️ Cara Kustomisasi (cukup edit 2 hal)

### 1. Taruh foto di `assets/images/`
Rename foto kamu jadi nama yang mudah, misalnya:
- `cover.jpg`
- `pol1.jpg`, `pol2.jpg`, `pol3.jpg`
- `gallery1.jpg`, `gallery2.jpg`
- `timeline1.jpg`, `timeline2.jpg`, `timeline3.jpg`

### 2. Edit `js/config.js`

```js
photos: {
    cover      : 'cover.jpg',     // Foto halaman depan
    polaroid1  : 'pol1.jpg',      // Kartu polaroid 1
    gallery1   : 'gallery1.jpg',  // Photobooth slot 1
    // ... dst
},

playlist: [
    // Ambil videoId dari URL YouTube: youtube.com/watch?v=XXXX
    { title: 'Nama Lagu', artist: 'Artist', videoId: 'XXXX' },
],

story: [
    // Ubah teks cerita di sini
],

polaroid: [
    // Ubah caption dan pesan rahasia polaroid
],

bucketList: [
    // Ubah daftar bucket list
],
```

---

## 🚀 Deploy ke Vercel

1. Push seluruh folder ini ke GitHub (termasuk `assets/images/`)
2. Buka [vercel.com](https://vercel.com) → New Project → Import repo
3. Langsung deploy — tidak perlu config apapun (pure static)
4. Bagikan linknya!

> **Pastikan folder `assets/images/` ikut di-push ke GitHub**, karena foto dibaca dari sana.

---

## 🎵 Musik

Halaman musik punya dua tab:
- **🎬 Lagu Kita** — YouTube player dengan playlist dari `CONFIG.playlist`
- **🎹 Ambient Synth** — musik generatif real-time dari Web Audio API

Untuk menambah lagu: salin bagian `?v=XXXXX` dari URL YouTube dan tempel ke `videoId` di config.

---

## 📝 Catatan

- Tidak ada build tool — buka `index.html` langsung di browser
- Foto dibaca dari `assets/images/` — tidak ada upload runtime
- Mobile-friendly (Tailwind responsive)
- Audio butuh interaksi user sebelum bisa diputar (sudah handled)
