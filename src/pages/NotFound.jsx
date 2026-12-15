import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";

export default function NotFound() {
  return (
    <EmptyState title="404 — Halaman tidak ditemukan" message="Alamat yang kamu buka tidak tersedia di BukuKu.">
      <Link to="/" className="btn-primary">Kembali ke Dashboard</Link>
    </EmptyState>
  );
}
