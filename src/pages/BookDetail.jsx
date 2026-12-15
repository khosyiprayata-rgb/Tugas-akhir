import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import FavoriteButton from "../components/FavoriteButton";
import StatusBadge from "../components/StatusBadge";

export default function BookDetail({ books, onToggleFavorite }) {
  const { id } = useParams(); // nilai :id dari URL /explore/:id
  const book = books.find((b) => b.id === id);

  // ID tidak ada di koleksi: tampilkan pesan yang jelas, bukan halaman kosong.
  if (!book) {
    return (
      <EmptyState
        title="Buku tidak ditemukan"
        message={`Tidak ada buku dengan ID "${id}". Mungkin sudah dihapus.`}
      >
        <Link to="/explore" className="btn-primary">Kembali ke daftar</Link>
      </EmptyState>
    );
  }

  return (
    <div className="space-y-4">
      <Link to="/explore" className="text-sm text-indigo-700 hover:underline">← Kembali ke daftar</Link>

      <article className="card space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{book.title}</h1>
            <p className="text-slate-600">oleh {book.author}</p>
          </div>
          <FavoriteButton
            active={book.favorite}
            title={book.title}
            onToggle={() => onToggleFavorite(book.id)}
          />
        </div>

        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-slate-500">Genre</dt>
            <dd className="mt-0.5 font-medium">{book.genre}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Status</dt>
            <dd className="mt-0.5"><StatusBadge status={book.status} /></dd>
          </div>
          <div>
            <dt className="text-slate-500">Jumlah halaman</dt>
            <dd className="mt-0.5 font-medium">{book.pages}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Favorit</dt>
            <dd className="mt-0.5 font-medium">{book.favorite ? "Ya ♥" : "Belum"}</dd>
          </div>
        </dl>

        <div className="flex gap-2">
          <Link to={`/manage?edit=${book.id}`} className="btn-primary">Edit buku</Link>
          <Link to="/explore" className="btn-secondary">Tutup</Link>
        </div>
      </article>
    </div>
  );
}
