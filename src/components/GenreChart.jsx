import { BarElement, CategoryScale, Chart as ChartJS, LinearScale, Tooltip } from "chart.js";
import { Bar } from "react-chartjs-2";
import EmptyState from "./EmptyState";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

// Grafik Chart.js: jumlah buku per genre. Dihitung ulang dari props "books" setiap render,
// jadi otomatis berubah saat buku ditambah, diedit, atau dihapus.
export default function GenreChart({ books }) {
  if (books.length === 0) {
    return <EmptyState title="Belum ada data" message="Tambahkan buku di halaman Kelola untuk melihat grafik." />;
  }

  const countByGenre = books.reduce((acc, book) => {
    acc[book.genre] = (acc[book.genre] ?? 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(countByGenre),
    datasets: [
      {
        label: "Jumlah buku",
        data: Object.values(countByGenre),
        backgroundColor: "#6366f1",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, ticks: { precision: 0 } },
    },
  };

  return (
    <div className="h-64" role="img" aria-label="Grafik batang jumlah buku per genre">
      <Bar data={data} options={options} />
    </div>
  );
}
