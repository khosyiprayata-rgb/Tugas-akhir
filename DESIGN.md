# DESIGN — BukuKu (Digital Library)

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan: Pelajar sering punya banyak buku yang ingin dibaca, sedang dibaca, dan sudah selesai, tetapi catatannya tercecer di chat, kertas, atau ingatan. Akibatnya buku sulit ditemukan lagi dan sulit tahu progres bacaan.
- Pengguna utama: Pelajar/mahasiswa yang suka membaca dan ingin mencatat koleksi bukunya di satu tempat.
- Aksi utama pengguna: Menambah buku ke koleksi, mencari dan memfilter koleksi, membuka detail buku, mengubah status baca, menandai buku favorit, dan menghapus buku.

## Fitur
- Fitur wajib yang akan saya buat:
  1. Dashboard: 4 kartu statistik + 1 grafik Chart.js (jumlah buku per genre).
  2. Daftar dinamis dengan `map()` dan `key` = `id` buku.
  3. Search judul/penulis.
  4. Filter genre dan status baca.
  5. Create, Read (detail), Update, Delete (dengan `window.confirm`).
  6. Validasi form dengan pesan jelas.
  7. API baca-saja (Open Library) dengan loading, hasil, dan error.
  8. Penyimpanan `localStorage` lewat custom hook `useLocalStorage`.
  9. Routing dengan navigasi aktif, detail `:id`, dan halaman Not Found.
  10. Responsif untuk ponsel dan desktop.
- Fitur unik pilihan saya: **Tandai favorit.** Tombol hati di kartu dan halaman detail, filter "Hanya favorit" di Explore, dan kartu statistik "Favorit" di Dashboard. Gunanya supaya buku yang paling penting mudah ditemukan lagi.
- Tambahan jika semua fitur wajib sudah lolos uji: tombol reset filter, tombol "Tambah ke koleksi" pada rekomendasi API.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| `/` | Sambutan, 4 kartu statistik, grafik buku per genre, panel rekomendasi dari Open Library | Lihat ringkasan, ganti topik rekomendasi, tambah buku rekomendasi ke koleksi |
| `/explore` | Daftar kartu buku, kolom pencarian, filter genre, filter status, saklar favorit | Cari, filter, tandai favorit, buka detail |
| `/explore/:id` | Detail satu buku (judul, penulis, genre, status, halaman, favorit) atau pesan "tidak ditemukan" | Tandai favorit, buka form edit, kembali ke daftar |
| `/manage` | Form tambah/edit (satu form yang sama) dan tabel/daftar data lokal | Tambah, edit, hapus |
| `/about` | Tujuan aplikasi, cara pakai, info pembuat yang aman dibagikan | Baca informasi |
| `*` | Pesan "Halaman tidak ditemukan" | Kembali ke Dashboard |

Alur utama: buka Explore → klik **Kelola** → tambah buku "Laskar Pelangi" → buka detail → edit status jadi "Selesai" → tandai favorit → refresh → data tetap ada dan Dashboard ikut berubah.

## Sketsa tampilan
- Desktop: navbar di atas (logo kiri, menu kanan). Dashboard: baris 4 kartu statistik, di bawahnya grafik di kiri (2/3 lebar) dan panel rekomendasi di kanan (1/3 lebar). Explore: bar pencarian + filter dalam satu baris, grid kartu 3 kolom. Manage: form di kiri (1/3), daftar buku di kanan (2/3).
- Mobile: navbar jadi tombol menu (hamburger). Semua blok ditumpuk satu kolom dengan urutan: statistik (2 kolom) → grafik → rekomendasi. Form Manage tampil di atas daftar. Tombol form selebar layar.
- Gaya: referensi **GitHub Primer** (https://primer.style/product/). Dipakai untuk penempatan aksi di daftar dan label status berbentuk pil.
  - Warna utama: indigo (`indigo-600`) untuk tombol utama, abu-abu (`slate`) untuk teks dan border, putih untuk kartu di atas latar `slate-50`.
  - Label status: hijau = Selesai, biru = Sedang dibaca, kuning = Ingin dibaca.
  - Tombol: utama = isi indigo; sekunder = garis tepi abu-abu; bahaya (hapus) = teks merah dengan garis tepi merah.
  - Jarak antarkartu `gap-4`, sudut membulat `rounded-xl`, tipografi bawaan sans-serif Tailwind.
- Kondisi UI:
  - Daftar kosong: pesan "Belum ada buku yang cocok" + tombol reset filter / ajakan menambah buku.
  - Input invalid: pesan merah di bawah kolom, form tidak tersimpan.
  - API loading: teks "Memuat rekomendasi..." dengan placeholder berdenyut.
  - API error: pesan "Gagal memuat rekomendasi" + tombol "Coba lagi". Koleksi lokal tetap bisa dipakai.

## Model data
- Nama entitas utama: `Book` (buku).
- Field dan tipe data:
  | Field | Tipe | Keterangan |
  |---|---|---|
  | `id` | string | unik dan stabil, dipakai sebagai `key` dan di URL |
  | `title` | string | wajib, 2–80 karakter |
  | `author` | string | wajib, 2–60 karakter |
  | `genre` | string | salah satu dari: Fiksi, Sains, Sejarah, Teknologi, Pengembangan Diri, Biografi |
  | `status` | string | `want` (Ingin dibaca), `reading` (Sedang dibaca), `done` (Selesai) |
  | `pages` | number | wajib, bilangan bulat 1–5000 |
  | `favorite` | boolean | fitur unik |
- Contoh satu item:
  ```json
  { "id": "b1", "title": "Bumi Manusia", "author": "Pramoedya Ananta Toer", "genre": "Fiksi", "status": "done", "pages": 535, "favorite": true }
  ```
- Sumber data awal: 150 buku di `src/data/initialBooks.js` (Fiksi 40, Teknologi 25, Pengembangan Diri 25, Sains 20, Sejarah 20, Biografi 20). Judul dan penulis adalah buku nyata. Jumlah halaman hanya perkiraan, sedangkan status baca dan favorit adalah contoh fiktif. Dipakai saat `localStorage` masih kosong.
- Key localStorage: `bukuku.books.v2` (dinaikkan dari `bukuku.books` agar data awal yang baru langsung tampil)
- API baca-saja dan lokasi tampilannya: Open Library Search,
  `https://openlibrary.org/search.json?q=subject:{topik}&limit=6&fields=key,title,author_name,first_publish_year`.
  Hasil (`docs[].title`, `docs[].author_name`, `docs[].first_publish_year`) tampil di panel "Rekomendasi Buku" pada Dashboard. Tanpa API key.

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| `Navbar` | Navigasi dengan `NavLink` aktif, menu hamburger di ponsel | tidak ada props |
| `StatCard` | Menampilkan satu angka ringkasan | `label`, `value`, `hint` |
| `GenreChart` | Grafik Chart.js jumlah buku per genre | `books` |
| `SearchBar` | Input pencarian terkontrol | `value`, `onChange` |
| `BookCard` | Kartu satu buku dengan tautan detail dan tombol favorit | `book`, `onToggleFavorite` |
| `StatusBadge` | Label status berwarna | `status` |
| `FavoriteButton` | Tombol hati untuk fitur unik | `active`, `onToggle` |
| `BookForm` | Form tambah/edit terkontrol + validasi | `initialBook`, `onSave`, `onCancel` |
| `RecommendationPanel` | Memanggil hook API, menampilkan loading/hasil/error | `books` (untuk cek duplikat), `onAddBook` |
| `EmptyState` | Pesan kondisi kosong | `title`, `message`, `children` |

- Pemilik state daftar: `App.jsx` lewat `useLocalStorage(STORAGE_KEY, initialBooks)` (`STORAGE_KEY = "bukuku.books.v2"`). App juga mendefinisikan `addBook`, `updateBook`, `deleteBook`, dan `toggleFavorite`, lalu mengirimnya ke halaman sebagai props (state lifting).
- Setelah form disimpan: `BookForm` memvalidasi, lalu memanggil `onSave(data)`. Halaman Manage meneruskannya ke `addBook` atau `updateBook` milik App. App memperbarui array tanpa mutasi (`[...books, newBook]` atau `map`). `useLocalStorage` menyimpan hasilnya, dan Dashboard serta Explore ikut ter-render ulang.
- Hook yang dipakai:
  - `useLocalStorage(key, initialValue)`: state yang otomatis disimpan di browser.
  - `useBookRecommendations(topic)`: `fetch()` di dalam `useEffect`, mengembalikan `{ data, loading, error, reload }`.
- Angka ringkasan dan grafik dihitung dari: array `books` di App (total = `length`, sedang dibaca/selesai/favorit = `filter().length`, grafik = jumlah per `genre`). Karena dihitung ulang tiap render, angkanya selalu mengikuti data terbaru.

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.
