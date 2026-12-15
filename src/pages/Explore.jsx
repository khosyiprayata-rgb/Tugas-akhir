import { useState } from "react";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import EmptyState from "../components/EmptyState";
import SearchBar from "../components/SearchBar";
import { GENRE_NAMES, STATUSES } from "../data/constants";

export default function Explore({ books, onToggleFavorite }) {
  // State filter disimpan di halaman ini karena hanya dipakai di sini.
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("all");
  const [status, setStatus] = useState("all");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const keyword = query.trim().toLowerCase();

  // Search + filter bisa dipakai bersamaan: buku harus lolos semua syarat.
  const visibleBooks = books.filter((book) => {
    const matchSearch =
      keyword === "" ||
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword);
    const matchGenre = genre === "all" || book.genre === genre;
    const matchStatus = status === "all" || book.status === status;
    const matchFavorite = !onlyFavorites || book.favorite;
    return matchSearch && matchGenre && matchStatus && matchFavorite;
  });

  const hasActiveFilter = keyword !== "" || genre !== "all" || status !== "all" || onlyFavorites;

  const resetFilters = () => {
    setQuery("");
    setGenre("all");
    setStatus("all");
    setOnlyFavorites(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Explore koleksi</h1>
        <p className="text-slate-600">Cari dan saring bukumu.</p>
      </div>

      <div className="card space-y-3">
        <div className="flex flex-col gap-3 md:flex-row">
          <SearchBar value={query} onChange={setQuery} />

          <div>
            <label htmlFor="filter-genre" className="sr-only">Filter genre</label>
            <select id="filter-genre" className="input" value={genre} onChange={(e) => setGenre(e.target.value)}>
              <option value="all">Semua genre</option>
              {GENRE_NAMES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-status" className="sr-only">Filter status</label>
            <select id="filter-status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">Semua status</option>
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={(e) => setOnlyFavorites(e.target.checked)}
            />
            Hanya favorit ♥
          </label>
          <div className="flex items-center gap-3">
            <p className="text-sm text-slate-500" aria-live="polite">
              Menampilkan {visibleBooks.length} dari {books.length} buku
            </p>
            {hasActiveFilter && (
              <button type="button" className="btn-secondary !py-1.5" onClick={resetFilters}>
                Reset filter
              </button>
            )}
          </div>
        </div>
      </div>

      {visibleBooks.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBooks.map((book) => (
            <BookCard key={book.id} book={book} onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Belum ada buku yang cocok"
          message={
            books.length === 0
              ? "Koleksimu masih kosong. Tambahkan buku pertamamu."
              : "Coba ubah kata kunci atau reset filter."
          }
        >
          {hasActiveFilter && (
            <button type="button" className="btn-secondary" onClick={resetFilters}>
              Reset filter
            </button>
          )}
          <Link to="/manage" className="btn-primary">Tambah buku</Link>
        </EmptyState>
      )}
    </div>
  );
}
