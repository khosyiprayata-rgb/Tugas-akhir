import { useEffect, useState } from "react";

// Custom hook: state biasa (seperti useState) yang otomatis disimpan di localStorage.
// - Saat pertama kali dipakai, nilai dibaca dari localStorage (kalau ada).
// - Setiap nilai berubah, nilai baru ditulis kembali ke localStorage.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      // localStorage diblokir atau isinya rusak: pakai nilai awal.
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Penyimpanan penuh atau diblokir: aplikasi tetap jalan tanpa menyimpan.
    }
  }, [key, value]);

  return [value, setValue];
}
