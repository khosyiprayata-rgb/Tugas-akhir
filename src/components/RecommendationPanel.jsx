import { useState } from "react";
import { GENRES } from "../data/constants";
import useBookRecommendations from "../hooks/useBookRecommendations";

// Panel terpisah untuk data dari API. Koleksi lokal tidak bergantung pada panel ini,
// jadi kalau API gagal, pengguna tetap bisa mengelola bukunya.
export default function RecommendationPanel({ books, onAddBook }) {
  const [genre, setGenre] = useState(GENRES[0]);
  const { data, loading, error, reload } = useBookRecommendations(genre.topic);

  const handleSelect = (e) => {
    setGenre(GENRES.find((g) => g.name === e.target.value));
  };

  const alreadyOwned = (title) =>
    books.some((b) => b.title.trim().toLowerCase() === title.trim().toLowerCase());

  const handleAdd = (doc) => {
    onAddBook({
      title: doc.title,
      author: doc.author_name?.[0] ?? "Tidak diketahui",
      genre: genre.name,
      status: "want",
      pages: doc.number_of_pages_median ?? 100, // 100 = perkiraan bila API tidak punya datanya
      favorite: false,
    });
  };

  return (
    <section className="card" aria-labelledby="rekomendasi-title">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 id="rekomendasi-title" className="text-lg font-semibold">Rekomendasi Buku</h2>
        <div>
          <label htmlFor="topik" className="sr-only">Topik rekomendasi</label>
          <select id="topik" className="input !w-auto" value={genre.name} onChange={handleSelect}>
            {GENRES.map((g) => (
              <option key={g.name} value={g.name}>{g.name}</option>
            ))}
          </select>
        </div>
      </div>
      <p className="mb-3 text-xs text-slate-400">Sumber: Open Library</p>

      {loading && (
        <ul className="space-y-2" aria-busy="true" aria-label="Memuat rekomendasi">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="h-12 animate-pulse rounded-lg bg-slate-100" />
          ))}
        </ul>
      )}

      {!loading && error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
          <p className="font-medium">Gagal memuat rekomendasi.</p>
          <p className="mt-0.5 text-xs">{error}. Periksa koneksi internetmu. Koleksi bukumu tetap bisa dipakai.</p>
          <button type="button" className="btn-secondary mt-2" onClick={reload}>
            Coba lagi
          </button>
        </div>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="text-sm text-slate-500">Tidak ada rekomendasi untuk topik ini.</p>
      )}

      {!loading && !error && data.length > 0 && (
        <ul className="space-y-2">
          {data.map((doc) => (
            <li key={doc.key} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{doc.title}</p>
                <p className="truncate text-xs text-slate-500">
                  {doc.author_name?.[0] ?? "Penulis tidak diketahui"}
                  {doc.first_publish_year ? ` · ${doc.first_publish_year}` : ""}
                </p>
              </div>
              <button
                type="button"
                className="btn-secondary shrink-0 !px-3 !py-1.5 text-xs"
                disabled={alreadyOwned(doc.title)}
                onClick={() => handleAdd(doc)}
              >
                {alreadyOwned(doc.title) ? "Sudah ada" : "+ Koleksi"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
