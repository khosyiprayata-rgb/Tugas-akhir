# Catatan penggunaan AI

| Tahap | Prompt yang saya pakai | Hasil / masalah | Perubahan saya | Cara saya menguji |
|---|---|---|---|---|
| 1. Rancang dan bangun kerangka | Saya menempelkan seluruh panduan Tugas Akhir (React Vibe Coding Challenge) ke asisten AI (Claude) dengan permintaan: "tolong kerjakan ini sesuai perintahnya, mulai dari `DESIGN.md` dulu, lalu buatkan file zip-nya". | AI membuat `DESIGN.md`, struktur proyek Vite + Tailwind, hook, komponen, halaman, `README.md`, dan draf catatan ini. Masalah: AI tidak bisa menjalankan `npm install`/`npm run build` di lingkungannya, jadi aplikasi belum pernah dijalankan di browser sebelum saya terima. | [ISI: apa yang kamu baca, ubah, atau perbaiki setelah menerima kode] | [ISI: mis. `npm install`, `npm run build`, coba alur tambah → detail → edit → hapus → refresh] |
| 2. [ISI] | [ISI: prompt asli yang kamu kirim, mis. memakai "Debug error" atau "Kerjakan satu fitur"] | [ISI] | [ISI] | [ISI] |
| 3. [ISI] | [ISI] | [ISI] | [ISI] | [ISI] |

## Catatan
- Panduan mensyaratkan **minimal tiga prompt yang benar-benar dipakai**. Baris 2 dan 3 harus kamu isi dari penggunaan AI yang sebenarnya (misalnya saat memperbaiki error, atau saat meminta penjelasan alur data). Jangan diisi dengan prompt yang tidak pernah kamu kirim.
- Baca semua kode sebelum Demo Day. Di sesi live modification kamu mengerjakan perubahan kecil **tanpa AI**, jadi kamu perlu tahu letak: state daftar buku (`src/App.jsx`), validasi (`src/components/BookForm.jsx`), filter (`src/pages/Explore.jsx`), dan hook (`src/hooks/`).
