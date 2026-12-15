import { useEffect, useState } from "react";

// Custom hook: mengambil rekomendasi buku dari Open Library (API publik, tanpa API key).
// Mengembalikan { data, loading, error, reload }.
export default function useBookRecommendations(topic) {
  const [state, setState] = useState({ data: [], loading: true, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const query = encodeURIComponent(`subject:${topic}`);
    const fields = "key,title,author_name,first_publish_year,number_of_pages_median";
    const url = `https://openlibrary.org/search.json?q=${query}&limit=6&fields=${fields}`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Server membalas dengan status ${res.status}`);
        return res.json();
      })
      .then((json) => {
        setState({ data: json.docs ?? [], loading: false, error: null });
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // permintaan dibatalkan karena topik berganti
        setState({ data: [], loading: false, error: err.message });
      });

    // Cleanup: batalkan request lama bila topik berubah atau komponen dilepas.
    return () => controller.abort();
  }, [topic, reloadKey]);

  const reload = () => setReloadKey((k) => k + 1);

  return { ...state, reload };
}
