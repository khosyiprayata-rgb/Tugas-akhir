import GenreChart from "../components/GenreChart";
import RecommendationPanel from "../components/RecommendationPanel";
import StatCard from "../components/StatCard";

export default function Dashboard({ books, onAddBook }) {
  // Semua angka dihitung dari array "books", jadi selalu ikut data terbaru.
  const total = books.length;
  const reading = books.filter((b) => b.status === "reading").length;
  const done = books.filter((b) => b.status === "done").length;
  const favorites = books.filter((b) => b.favorite).length;

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold text-slate-900">Halo, selamat datang di BukuKu 👋</h1>
        <p className="mt-1 text-slate-600">Ringkasan koleksi bacaanmu hari ini.</p>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Ringkasan koleksi">
        <StatCard label="Total buku" value={total} hint="di koleksimu" />
        <StatCard label="Sedang dibaca" value={reading} hint="semangat membaca!" />
        <StatCard label="Selesai" value={done} hint="sudah tamat" />
        <StatCard label="Favorit" value={favorites} hint="ditandai ♥" />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card lg:col-span-2" aria-labelledby="grafik-title">
          <h2 id="grafik-title" className="mb-3 text-lg font-semibold">Buku per genre</h2>
          <GenreChart books={books} />
        </section>

        <div className="lg:col-span-1">
          <RecommendationPanel books={books} onAddBook={onAddBook} />
        </div>
      </div>
    </div>
  );
}
