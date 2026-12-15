import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import StatusBadge from "./StatusBadge";

// Kartu satu buku. Judul menuju halaman detail, tombol hati memanggil callback dari parent.
export default function BookCard({ book, onToggleFavorite }) {
  return (
    <article className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-900">
            <Link to={`/explore/${book.id}`} className="hover:text-indigo-700 hover:underline">
              {book.title}
            </Link>
          </h3>
          <p className="truncate text-sm text-slate-500">{book.author}</p>
        </div>
        <FavoriteButton
          active={book.favorite}
          title={book.title}
          onToggle={() => onToggleFavorite(book.id)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={book.status} />
        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs text-slate-600">
          {book.genre}
        </span>
      </div>

      <p className="text-xs text-slate-400">{book.pages} halaman</p>
    </article>
  );
}
