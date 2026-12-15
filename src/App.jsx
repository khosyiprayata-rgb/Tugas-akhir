import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { STORAGE_KEY } from "./data/constants";
import initialBooks from "./data/initialBooks";
import useLocalStorage from "./hooks/useLocalStorage";
import About from "./pages/About";
import BookDetail from "./pages/BookDetail";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import Manage from "./pages/Manage";
import NotFound from "./pages/NotFound";
import createId from "./utils/createId";

export default function App() {
  // State utama aplikasi: daftar buku. Disimpan di sini (state lifting) karena dipakai
  // oleh banyak halaman: Dashboard, Explore, Detail, dan Manage.
  const [books, setBooks] = useLocalStorage(STORAGE_KEY, initialBooks);

  // Semua fungsi ubah data memakai bentuk fungsional dan TIDAK memutasi array lama.
  const addBook = (data) => {
    const newBook = { ...data, id: createId() };
    setBooks((prev) => [...prev, newBook]);
  };

  const updateBook = (id, changes) => {
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...changes } : b)));
  };

  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const toggleFavorite = (id) => {
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, favorite: !b.favorite } : b)));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Routes>
          <Route path="/" element={<Dashboard books={books} onAddBook={addBook} />} />
          <Route path="/explore" element={<Explore books={books} onToggleFavorite={toggleFavorite} />} />
          <Route path="/explore/:id" element={<BookDetail books={books} onToggleFavorite={toggleFavorite} />} />
          <Route
            path="/manage"
            element={<Manage books={books} onAdd={addBook} onUpdate={updateBook} onDelete={deleteBook} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-sm text-slate-500">
        BukuKu · dibuat untuk React Vibe Coding Challenge
      </footer>
    </div>
  );
}
