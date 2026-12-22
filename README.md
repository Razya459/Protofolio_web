# Portofolio — Razya Fahmi Afrianto

Website portofolio satu halaman yang ringan, responsif, dan cepat dimuat dengan gaya **Editorial Minimal Modern**, dibangun menggunakan **Vite**, **Semantic HTML5**, **Modern CSS**, **Vanilla JavaScript (ES Modules)**, dan **GSAP** (`ScrollTrigger` + `SplitText`).

## Struktur Folder
```text
├── index.html                  # Markup semantik, meta SEO, Google Fonts
├── public/images/              # Aset gambar lokal proyek
├── src/
│   ├── data/projects.js        # Data proyek produksi (awal: [])
│   ├── styles/
│   │   ├── tokens.css          # Palet warna, tipografi, spacing, radius
│   │   ├── base.css            # Reset, fokus keyboard, utilitas, tombol
│   │   ├── sections.css        # Styling tiap section & responsive
│   │   └── dev-editor.css      # Styling editor lokal (hanya saat DEV)
│   └── js/
│       ├── main.js             # Entry point, navigasi, modal detail
│       ├── animations.js       # Animasi GSAP, ScrollTrigger, SplitText
│       ├── render.js           # Render aman (textContent) & placeholder SVG
│       ├── projectsStore.js    # Baca/tulis localStorage & export projects.js
│       ├── utils.js            # Helper DOM, sanitasi URL, kompresi canvas
│       └── devEditor.js        # UI editor proyek lokal (hanya saat DEV)
└── vite.config.js
```

## Menjalankan Secara Lokal

1. Pasang dependency (cukup sekali):
   ```bash
   npm install
   ```
   *(Di PowerShell Windows jika `npm.ps1` diblokir Execution Policy, gunakan `npm.cmd`.)*
2. Jalankan development server:
   ```bash
   npm run dev
   ```
3. Build produksi:
   ```bash
   npm run build
   ```
4. Pratinjau hasil build produksi secara lokal:
   ```bash
   npm run preview
   ```

## Menambah Proyek lewat Editor Lokal & Export

Saat menjalankan `npm run dev`, toolbar khusus **`DEV ONLY`** otomatis muncul di section **Karya Unggulan**:
- **`+ Tambah Proyek`**: Tambah kartu baru (wajib isi *Judul* & *Kategori*; opsional *Tahun*, *Tag*, *Deskripsi*, *Link Live*, *Link Repo*, dan *Visual*).
- **`Edit` / `Hapus`**: Perbarui atau hapus proyek di setiap kartu.
- **`Reset ke data awal`**: Hapus data lokal di `localStorage` dan kembali ke isi `src/data/projects.js`.
- **`Export projects.js`**: Mengunduh file `projects.js` siap pakai (`export const projects = [...];`).

Langkah memublikasikan proyek yang sudah dibuat:
1. Klik **`Export projects.js`**.
2. Gantikan isi file `src/data/projects.js` dengan file yang baru diunduh.
3. Jalankan `npm run build` — seluruh kontrol editor lokal otomatis hilang dari hasil build (`dist/`) karena dibungkus `import.meta.env.DEV`.

## Mengganti / Menambahkan Gambar Lokal

1. Simpan file gambar (disarankan format `.webp` atau `.jpg` terkompresi) ke dalam folder `public/images/`, misalnya `public/images/proyek-1.webp`.
2. Pada editor lokal, pilih mode visual **Path Lokal** lalu isi `/images/proyek-1.webp` (atau tulis langsung di field `"image"` pada `src/data/projects.js`).
3. Jika sebelumnya memakai **Upload Gambar** (base64 hasil kompresi `<canvas>`), sebaiknya pindahkan file aslinya ke `public/images/` sebelum build produksi agar ukuran bundle tetap ringan.

## Catatan Aksesibilitas & Animasi
- Animasi GSAP dibungkus `gsap.matchMedia()` dan otomatis dinonaktifkan bagi pengguna dengan pengaturan `prefers-reduced-motion: reduce`.
- Semua input pengguna dirender dengan `textContent` dan URL divalidasi (`https:`, `http:`, atau path relatif `/...`).
