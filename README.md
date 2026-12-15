# BukuKu — Digital Library

Aplikasi untuk pelajar yang ingin mencatat buku bacaannya di satu tempat: buku yang ingin dibaca, sedang dibaca, dan sudah selesai. Bisa dicari, difilter, dan ditandai sebagai favorit.

## Fitur
- **Dashboard**: 4 kartu statistik (total, sedang dibaca, selesai, favorit) dan grafik buku per genre (Chart.js).
- **Explore**: daftar buku, pencarian judul/penulis, filter genre dan status, tombol reset filter.
- **Detail** (`/explore/:id`): informasi lengkap satu buku. ID yang tidak ada menampilkan pesan jelas.
- **Kelola** (`/manage`): tambah, edit, dan hapus buku (dengan konfirmasi). Satu form dipakai untuk tambah dan edit, lengkap dengan validasi.
- **Rekomendasi buku** dari API publik Open Library (tanpa API key), lengkap dengan status loading dan error.
- **Fitur unik: Tandai favorit** ♥ di kartu dan halaman detail, filter "Hanya favorit", dan kartu statistik favorit.
- Berisi 150 buku contoh (6 genre) di `src/data/initialBooks.js`. Judul dan penulis nyata, jumlah halaman perkiraan, status dan favorit hanya contoh.
- Data tersimpan di `localStorage` (key `bukuku.books.v2`), jadi tetap ada setelah refresh. Untuk mengembalikan 150 buku awal: DevTools → Application → Local Storage → hapus key tersebut lalu refresh.
- Responsif untuk ponsel dan desktop.

## Tech stack
- React 18 + JavaScript (JSX), Vite
- Tailwind CSS 3
- React Router DOM 6
- Chart.js + react-chartjs-2
- `fetch()` bawaan browser dan `localStorage`

## Cara menjalankan
1. Clone repo.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Untuk cek production build, jalankan `npm run build` lalu `npm run preview`.

## Screenshot dan demo
![Tampilan utama aplikasi](docs/screenshot.png)

> TODO sebelum dikumpulkan: ambil screenshot Dashboard, simpan sebagai `docs/screenshot.png`, lalu isi tautan di bawah.

- [Demo online](URL-DEPLOY)
- [Slide deck proyek](URL-ATAU-PATH-SLIDE)
- [Rekaman presentasi (Jam.dev)](URL-JAM)

## Deploy
Build command `npm run build`, output directory `dist`. Refresh pada URL seperti `/explore/b1` butuh fallback ke `index.html`. Sudah disiapkan lewat `vercel.json` (Vercel) dan `public/_redirects` (Netlify).

## Dokumen
- [Rancangan proyek](DESIGN.md)
- [Catatan penggunaan AI](AI-LOG.md)

## Self-assessment
Centang hanya setelah kamu melihat hasilnya sendiri di browser.

- [ ] Isi form dengan data valid. Item baru tampil dan dapat dibuka di halaman detail.
- [ ] Kirim input kosong atau tidak valid. Aplikasi menampilkan pesan dan tidak menyimpan perubahan.
- [ ] Edit dan hapus satu item. Membatalkan konfirmasi hapus mempertahankan item.
- [ ] Coba search dan filter sendiri-sendiri dan bersama. Periksa pesan saat hasilnya kosong.
- [ ] Refresh setelah perubahan CRUD. Periksa daftar, kartu statistik, dan grafik.
- [ ] Uji API saat normal dan saat request gagal (mis. DevTools → Network → Offline). Periksa pesan loading/error dan CRUD lokal.
- [ ] Buka langsung URL detail dan refresh pada URL produksi.
- [ ] Buka rute yang tidak tersedia dan ID yang tidak ada. Pastikan pengguna bisa kembali.
- [ ] Coba layar ponsel dan desktop, periksa console, lalu jalankan `npm run build` dan `npm run preview`.
- [ ] Deploy ke Vercel/Netlify dan uji kembali alur utama dari browser baru.
- [ ] Repo GitHub dapat dibuka oleh mentor dan URL demo ada di README.
- [ ] Slide deck dan rekaman Jam.dev dapat dibuka oleh mentor.
