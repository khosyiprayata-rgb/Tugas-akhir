// Input pencarian terkontrol: nilainya disimpan di parent, bukan di sini.
export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex-1">
      <label htmlFor="search" className="sr-only">
        Cari judul atau penulis
      </label>
      <input
        id="search"
        type="search"
        className="input"
        placeholder="Cari judul atau penulis..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
