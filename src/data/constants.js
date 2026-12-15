// Daftar genre. "topic" dipakai sebagai kata kunci subject di Open Library.
export const GENRES = [
  { name: "Fiksi", topic: "fiction" },
  { name: "Sains", topic: "science" },
  { name: "Sejarah", topic: "history" },
  { name: "Teknologi", topic: "programming" },
  { name: "Pengembangan Diri", topic: "self-help" },
  { name: "Biografi", topic: "biography" },
];

export const GENRE_NAMES = GENRES.map((g) => g.name);

// Kelas Tailwind ditulis lengkap supaya terdeteksi saat build.
export const STATUSES = [
  { value: "want", label: "Ingin dibaca", badge: "bg-amber-100 text-amber-800 border-amber-200" },
  { value: "reading", label: "Sedang dibaca", badge: "bg-blue-100 text-blue-800 border-blue-200" },
  { value: "done", label: "Selesai", badge: "bg-green-100 text-green-800 border-green-200" },
];

export const getStatus = (value) => STATUSES.find((s) => s.value === value);

// Versi key dinaikkan ke v2 supaya 150 buku data awal yang baru langsung tampil,
// walaupun browser sudah menyimpan data lama (8 buku) dari versi sebelumnya.
export const STORAGE_KEY = "bukuku.books.v2";
