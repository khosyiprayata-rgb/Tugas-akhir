import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import BookForm from "../components/BookForm";
import EmptyState from "../components/EmptyState";
import StatusBadge from "../components/StatusBadge";

export default function Manage({ books, onAdd, onUpdate, onDelete }) {
  // Mode edit ditentukan dari URL: /manage?edit=<id>
  const [searchParams, setSearchParams] = useSearchParams();
  const editId = searchParams.get("edit");
  const editingBook = books.find((b) => b.id === editId); // undefined = mode tambah

  const [notice, setNotice] = useState("");

  const handleSave = (data) => {
    if (editingBook) {
      onUpdate(editingBook.id, data);
      setNotice(`Perubahan "${data.title}" disimpan.`);
      setSearchParams({}); // keluar dari mode edit
    } else {
      onAdd(data);
      setNotice(`Buku "${data.title}" ditambahkan.`);
    }
  };

  const handleEdit = (id) => {
    setNotice("");
    setSearchParams({ edit: id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => setSearchParams({});

  const handleDelete = (book) => {
    // Konfirmasi sederhana bawaan browser. Kalau dibatalkan, tidak ada yang berubah.
    if (!window.confirm(`Hapus buku "${book.title}"?`)) return;
    onDelete(book.id);
    setNotice(`Buku "${book.title}" dihapus.`);
    if (book.id === editId) setSearchParams({});
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kelola buku</h1>
        <p className="text-slate-600">Tambah, ubah, atau hapus buku di koleksimu.</p>
      </div>

      {notice && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800" role="status">
          {notice}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          {/* key berubah => form dibuat ulang dengan data yang benar saat pindah antara tambah/edit */}
          <BookForm
            key={editingBook ? editingBook.id : "new"}
            initialBook={editingBook ?? null}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>

        <section className="lg:col-span-2" aria-labelledby="daftar-title">
          <h2 id="daftar-title" className="mb-2 text-lg font-semibold">Koleksi ({books.length})</h2>

          {books.length === 0 ? (
            <EmptyState title="Koleksi masih kosong" message="Isi form di samping untuk menambah buku pertamamu." />
          ) : (
            <ul className="space-y-2">
              {books.map((book) => (
                <li key={book.id} className="card flex flex-wrap items-center justify-between gap-3 !p-3">
                  <div className="min-w-0">
                    <Link to={`/explore/${book.id}`} className="block truncate font-medium hover:text-indigo-700 hover:underline">
                      {book.favorite && <span className="text-rose-500">♥ </span>}
                      {book.title}
                    </Link>
                    <p className="truncate text-sm text-slate-500">{book.author} · {book.genre}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={book.status} />
                    <button type="button" className="btn-secondary !px-3 !py-1.5" onClick={() => handleEdit(book.id)}>
                      Edit
                    </button>
                    <button type="button" className="btn-danger !px-3 !py-1.5" onClick={() => handleDelete(book)}>
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
