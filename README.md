# 🚀 Portfolio Website

Website portofolio interaktif dengan React + Vite.

---

## 📁 Struktur Folder

```
portfolio/
├── index.html                 ← Entry point HTML
├── package.json               ← Dependencies & scripts
├── vite.config.js             ← Konfigurasi Vite
├── src/
│   ├── main.jsx               ← React entry point
│   └── Portfolio.jsx          ← Komponen utama (EDIT DI SINI)
└── public/                    ← File statis (favicon, gambar, dll.)
```

---

## ⚡ Cara Menjalankan

### Prasyarat
Pastikan **Node.js** sudah terinstal di komputer Anda.
- Download di: https://nodejs.org (pilih versi LTS)
- Cek apakah sudah terinstal: buka Terminal/CMD, ketik `node -v`

### Langkah-langkah

#### 1. Extract file ZIP
Unzip file `portfolio.zip` ke folder mana saja.

#### 2. Buka Terminal/CMD
- **Windows**: Klik kanan folder → "Open in Terminal" (atau buka CMD, ketik `cd path/ke/folder`)
- **Mac**: Klik kanan folder → "New Terminal at Folder"
- **Linux**: Klik kanan folder → "Open Terminal Here"

#### 3. Install dependencies
```bash
npm install
```

#### 4. Jalankan website
```bash
npm run dev
```

#### 5. Buka di browser
Website akan otomatis terbuka di: **http://localhost:3000**

Jika tidak terbuka otomatis, buka browser dan ketik URL di atas.

---

## ✏️ Cara Menambah Proyek

Buka file `src/Portfolio.jsx`, cari bagian **PROJECTS** (sekitar baris 62), lalu tambahkan objek baru:

```javascript
const PROJECTS = [
  // ... proyek yang sudah ada ...

  // ← Tambahkan proyek baru di sini:
  {
    id: "nama-unik-proyek",
    name: "Nama Proyek Baru",
    desc: "Deskripsi singkat tentang proyek ini...",
    url: "https://link-ke-demo-atau-repo.com",
    cover: "https://url-gambar-cover.jpg",
    tags: ["Python", "AI", "Data"],
  },
];
```

Simpan file, dan website akan otomatis refresh menampilkan proyek baru!

---

## 👤 Cara Mengedit Profil

Buka `src/Portfolio.jsx`, edit bagian **PROFILE** di baris paling atas:

```javascript
const PROFILE = {
  name: "Nama Anda",                    // ← Ganti nama
  tagline: {
    en: "Your English tagline",          // ← Tagline Inggris
    id: "Tagline bahasa Indonesia",      // ← Tagline Indonesia
  },
  bio: {
    en: "Your bio in English...",        // ← Bio Inggris
    id: "Bio dalam bahasa Indonesia...", // ← Bio Indonesia
  },
  email: "email@anda.com",              // ← Email kontak
  socials: [                             // ← Link sosial media
    { label: "GitHub", url: "https://github.com/username" },
    { label: "LinkedIn", url: "https://linkedin.com/in/username" },
    { label: "Instagram", url: "https://instagram.com/username" },
  ],
  skills: ["Python", "AI", "SQL"],       // ← Daftar keahlian
};
```

---

## 🌐 Cara Deploy (Online)

### Opsi 1: Vercel (Gratis & Paling Mudah)
1. Push folder ini ke GitHub
2. Buka https://vercel.com → Sign up dengan GitHub
3. Klik "New Project" → Pilih repo Anda
4. Klik "Deploy" — selesai!

### Opsi 2: Netlify (Gratis)
1. Jalankan `npm run build` (menghasilkan folder `dist/`)
2. Buka https://netlify.com → Sign up
3. Drag & drop folder `dist/` ke halaman Netlify

### Opsi 3: GitHub Pages
1. Install gh-pages: `npm install -D gh-pages`
2. Tambahkan di package.json scripts: `"deploy": "vite build && gh-pages -d dist"`
3. Jalankan: `npm run deploy`

---

## 🛠️ Perintah yang Tersedia

| Perintah            | Fungsi                                      |
|---------------------|---------------------------------------------|
| `npm run dev`       | Jalankan server development (localhost:3000) |
| `npm run build`     | Build untuk production (output: `dist/`)     |
| `npm run preview`   | Preview hasil build                          |
