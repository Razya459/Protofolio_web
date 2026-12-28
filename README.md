<div align="center">

<img src="assets/readme-banner-v2.svg" alt="RAZYA — animated 8-bit pixel portfolio banner" width="100%" />

<br>

## ██ PORTFOLIO // RAZYA FAHMI ██

**Video Editor & Motion Graphic Designer** — satu halaman, penuh tekstur pixel, dan berasa kayak level baru pas dibuka.

![React](https://img.shields.io/badge/React-19-2B2D2F?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-F6B519?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-4-2B2D2F?style=flat-square)
![GSAP](https://img.shields.io/badge/GSAP-3-F6B519?style=flat-square)
![Lucide](https://img.shields.io/badge/lucide--react-1.94-2B2D2F?style=flat-square)

<img src="assets/readme-divider.svg" alt="Animated pixel divider" width="100%" />

</div>

> [!NOTE]
> **PRESS START →** Website ini dibangun ulang dengan gaya **8-bit / pixel** mengacu pada opening Mojang: huruf `RAZYA` tebal berbasis bitmap `8x8`, cursor panah Windows pixel tanpa trail, sudut kotak semua, hard shadow, dan palet gelap `#141618` + amber `#F6B519`.

---

## ▸ PLAYER ONE // FITUR

| ▪ | Fitur | Deskripsi |
|:---:|---|---|
| **01** | **Mojang Pixel Intro** | Opening `RAZYA` bitmap `8x8` tebal, reveal per-blok, drop + squash/stretch, debu amber, splash text miring, dan efek suara 8-bit (bisa di-mute / di-skip). |
| **02** | **Windows Pixel Cursor** | Panah klasik Windows versi 8-bit dengan hotspot ujung kiri-atas, isi amber saat hover, percikan kotak saat klik — **tanpa trail** saat digeser. |
| **03** | **Editorial Pixel UI** | Semua sudut kotak (`border-radius: 0`), divider panah badge, watermark angka hollow `01`–`04`, kutipan amber, dan watermark vertikal `[NAME] © 2026`. |
| **04** | **Manage Mode** | Tambah / edit / hapus proyek langsung dari website, tersimpan otomatis di `localStorage`. |
| **05** | **Video Lightbox** | Putar proyek video (YouTube / URL langsung) dalam modal pixel tanpa meninggalkan halaman. |
| **06** | **Responsif & Accessible** | Dukungan `prefers-reduced-motion`, keyboard-friendly, dan navigasi cepat anti-delay. |

<img src="assets/readme-divider.svg" alt="Animated pixel divider" width="100%" />

## ▸ INVENTORY // TECH STACK

<img src="assets/readme-stack.svg" alt="Animated pixel tech stack cards" width="100%" />

```text
┌──────────────────────────────────────────────────────────┐
│  TOKENS                                                  │
│  canvas   #141618   ▪   surface  #1D2023                 │
│  accent   #F6B519   ▪   charcoal #F1F0EC                 │
│  slate    #A4A8AC   ▪   rule     #3A3E42                 │
└──────────────────────────────────────────────────────────┘
```

---

## ▸ STRUKTUR FOLDER

```text
├── index.html                       # Meta, Google Fonts, preload hero
├── assets/                          # SVG animasi untuk README ini
│   ├── readme-banner-v2.svg
│   ├── readme-divider.svg
│   ├── readme-stack.svg
│   └── readme-footer-v2.svg
├── public/images/                   # Portrait, logo software, thumbnail
├── src/
│   ├── App.jsx                      # State proyek, localStorage, modal
│   ├── index.css                    # Tema pixel + Tailwind v4 tokens
│   ├── data/portfolioData.js        # SATU file untuk semua data pribadi & proyek awal
│   ├── hooks/usePortfolioAnimations.js  # GSAP + ScrollTrigger + hover motion
│   └── components/
│       ├── IntroOverlay.jsx         # Opening Mojang + audio 8-bit
│       ├── CustomCursor.jsx         # Panah Windows pixel
│       ├── Navbar.jsx  Hero.jsx  About.jsx  Services.jsx
│       ├── ProjectsSection.jsx  ProjectCard.jsx
│       ├── ProjectModal.jsx  VideoLightboxModal.jsx
│       ├── Decorations.jsx  BackgroundDecor.jsx  Footer.jsx
└── vite.config.js
```

---

## ▸ CARA MAIN // MENJALANKAN LOKAL

**1. Install dependency** (cukup sekali):

```bash
npm install
```

**2. Nyalakan dev server:**

```bash
npm.cmd run dev
```

> 🪟 Di PowerShell Windows, pakai `npm.cmd` kalau `npm.ps1` diblokir oleh Execution Policy.

**3. Build produksi & pratinjau:**

```bash
npm.cmd run build
npm.cmd run preview
```

---

## ▸ EDIT MODE // KUSTOMISASI

Semua konten pribadi, bio, kontak, layanan, skill, dan sample proyek ada di satu tempat: **`src/data/portfolioData.js`**.

- **Ubah identitas / kontak / bio** → edit field di `portfolioData`.
- **Tambah / edit / hapus proyek dari browser** → nyalakan **Manage Mode** di section *Projects*. Perubahan tersimpan di `localStorage` (key: `creative-portfolio-video-projects-v1`).
- **Gambar lokal** → taruh file `.webp` / `.jpg` di `public/images/`, lalu pakai path `/images/nama-file.webp` pada `image` / `thumbnailUrl`.

---

## ▸ SIDE QUEST // AKSESIBILITAS

- Animasi GSAP & SVG README otomatis dimatikan saat `prefers-reduced-motion: reduce`.
- Cursor kustom hanya aktif di perangkat *fine pointer*; touch tetap memakai cursor native.
- Input proyek dirender aman dan URL divalidasi sebelum dipakai.

---

<div align="center">

<img src="assets/readme-footer-v2.svg" alt="Animated pixel cursor and marquee footer" width="100%" />

<br>

### ▪ THANKS FOR PLAYING ▪

**Razya Fahmi Afrianto** · `razyafahmi459@gmail.com` · [Instagram](https://instagram.com) · [Behance](https://behance.net) · [Vimeo](https://vimeo.com)

<sub>RAZYA FAHMI © 2026 — BUILT WITH PIXELS &amp; COFFEE ☕</sub>

</div>
