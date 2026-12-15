export default function About() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Tentang BukuKu</h1>

      <section className="card space-y-2">
        <h2 className="text-lg font-semibold">Tujuan aplikasi</h2>
        <p className="text-slate-600">
          BukuKu membantu pelajar mencatat buku yang ingin dibaca, sedang dibaca, dan sudah selesai di satu tempat.
          Cari bukumu dengan cepat, tandai yang favorit, dan lihat progres bacaanmu di Dashboard.
        </p>
      </section>

      <section className="card space-y-2">
        <h2 className="text-lg font-semibold">Cara pakai singkat</h2>
        <ol className="list-decimal space-y-1 pl-5 text-slate-600">
          <li>Buka <strong>Kelola</strong> untuk menambah buku.</li>
          <li>Buka <strong>Explore</strong> untuk mencari dan menyaring koleksi.</li>
          <li>Klik judul buku untuk melihat detail, lalu tandai favorit dengan ikon hati.</li>
          <li>Lihat ringkasan dan grafik di <strong>Dashboard</strong>.</li>
        </ol>
        <p className="text-sm text-slate-500">
          Data tersimpan di browser (localStorage) pada perangkat ini, jadi tidak perlu login.
        </p>
      </section>

      <section className="card space-y-2">
        <h2 className="text-lg font-semibold">Pembuat</h2>
        <p className="text-slate-600">
          Dibuat oleh Khosyi Abqory Prayata, pelajar yang sedang belajar pengembangan web, sebagai tugas akhir
          React Vibe Coding Challenge.
        </p>
        <p className="text-sm text-slate-500">
          Dibangun dengan React, Vite, Tailwind CSS, React Router, dan Chart.js. Data rekomendasi dari Open Library.
        </p>
      </section>
    </div>
  );
}
