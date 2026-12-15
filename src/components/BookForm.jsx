import { useState } from "react";
import { GENRE_NAMES, STATUSES } from "../data/constants";

const emptyForm = {
  title: "",
  author: "",
  genre: GENRE_NAMES[0],
  status: "want",
  pages: "",
  favorite: false,
};

// Aturan validasi. Mengembalikan objek { namaField: "pesan error" }; kosong berarti valid.
function validate(form) {
  const errors = {};
  const title = form.title.trim();
  const author = form.author.trim();
  const pages = Number(form.pages);

  if (!title) errors.title = "Judul wajib diisi.";
  else if (title.length < 2) errors.title = "Judul minimal 2 karakter.";
  else if (title.length > 80) errors.title = "Judul maksimal 80 karakter.";

  if (!author) errors.author = "Penulis wajib diisi.";
  else if (author.length < 2) errors.author = "Nama penulis minimal 2 karakter.";
  else if (author.length > 60) errors.author = "Nama penulis maksimal 60 karakter.";

  if (form.pages === "") errors.pages = "Jumlah halaman wajib diisi.";
  else if (!Number.isInteger(pages) || pages < 1 || pages > 5000)
    errors.pages = "Jumlah halaman harus bilangan bulat 1 sampai 5000.";

  return errors;
}

// Satu form untuk tambah DAN edit.
// - initialBook ada  -> mode edit (kolom terisi data lama)
// - initialBook null -> mode tambah (kolom kosong)
export default function BookForm({ initialBook, onSave, onCancel }) {
  const [form, setForm] = useState(
    initialBook ? { ...initialBook, pages: String(initialBook.pages) } : emptyForm
  );
  const [errors, setErrors] = useState({});

  // Controlled input: nilai kolom selalu dari state "form".
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // ada error: jangan simpan

    onSave({
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre,
      status: form.status,
      pages: Number(form.pages),
      favorite: form.favorite,
    });

    if (!initialBook) setForm(emptyForm); // mode tambah: kosongkan form setelah tersimpan
  };

  const fieldError = (name) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1 text-xs text-red-600" role="alert">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={handleSubmit} className="card space-y-4" noValidate>
      <h2 className="text-lg font-semibold">{initialBook ? "Edit buku" : "Tambah buku"}</h2>

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">Judul</label>
        <input
          id="title"
          name="title"
          className="input"
          value={form.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
        />
        {fieldError("title")}
      </div>

      <div>
        <label htmlFor="author" className="mb-1 block text-sm font-medium">Penulis</label>
        <input
          id="author"
          name="author"
          className="input"
          value={form.author}
          onChange={handleChange}
          aria-invalid={Boolean(errors.author)}
          aria-describedby={errors.author ? "author-error" : undefined}
        />
        {fieldError("author")}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="genre" className="mb-1 block text-sm font-medium">Genre</label>
          <select id="genre" name="genre" className="input" value={form.genre} onChange={handleChange}>
            {GENRE_NAMES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="mb-1 block text-sm font-medium">Status</label>
          <select id="status" name="status" className="input" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="pages" className="mb-1 block text-sm font-medium">Jumlah halaman</label>
        <input
          id="pages"
          name="pages"
          type="number"
          inputMode="numeric"
          className="input"
          value={form.pages}
          onChange={handleChange}
          aria-invalid={Boolean(errors.pages)}
          aria-describedby={errors.pages ? "pages-error" : undefined}
        />
        {fieldError("pages")}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="favorite" checked={form.favorite} onChange={handleChange} />
        Tandai sebagai favorit ♥
      </label>

      <div className="flex gap-2">
        <button type="submit" className="btn-primary flex-1 sm:flex-none">
          {initialBook ? "Simpan perubahan" : "Tambah buku"}
        </button>
        {initialBook && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
