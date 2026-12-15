// Fitur unik: tombol hati untuk menandai buku favorit.
export default function FavoriteButton({ active, onToggle, title = "buku" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label={active ? `Hapus ${title} dari favorit` : `Tandai ${title} sebagai favorit`}
      className={`rounded-full p-2 text-xl leading-none transition hover:bg-rose-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
        active ? "text-rose-500" : "text-slate-300 hover:text-rose-400"
      }`}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}
