# Aturan Proyek Website Portofolio

## Tujuan Proyek
Website portofolio kreatif satu halaman (Video Editing & Motion Graphics) yang ringan, responsif, dan estetik dengan gaya editorial flat mengacu pada `Creative Portfolio.pdf`.

## Tech Stack Wajib
- **React + Vite + Tailwind CSS v4 (`@tailwindcss/vite`) + `lucide-react`**.
- Font: Google Fonts (`Poppins` 700/800/900 untuk display heading + `Plus Jakarta Sans` untuk body text).
- Seluruh data pribadi & sample project disimpan di satu file config: `src/data/portfolioData.js`.
- Persistensi proyek (tambah/edit/hapus) menggunakan `localStorage`.

## Aturan Desain Visual
- Background utama: Flat Soft Light Gray `#EAEBEB`.
- Aksen utama: Warm Amber-Yellow `#F6B519`.
- Teks & ikon utama: Deep Charcoal `#2B2D2F`; teks sekunder: Slate Gray `#55575A`.
- Gaya strictly flat editorial: tanpa dark mode, tanpa neon gradient, tanpa drop shadow berat.
- Motif berulang: tanda kutip pembuka amber (`“`), titik akhir amber (`.`), watermark angka hollow outlined (`01`–`04`), section divider dengan badge lingkaran panah kanan (`>`), watermark vertikal di tepi kanan desktop (`[NAME] © 2026`), dan ikon doodle monoline tipis.

## Verifikasi
Setelah perubahan kode, jalankan `npm.cmd run build` untuk memastikan tidak ada error build, lalu cek alur interaksi (filter kategori, Manage Mode, tambah/edit/hapus proyek, dan Video Lightbox modal).
