import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchCatalog } from '../api/marvel.js';

// Carga paginada de cómics o personajes con búsqueda.
export default function useCatalog(kind, search) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [source, setSource] = useState(null);
  const controllerRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    setItems([]);
    fetchCatalog({ kind, search, signal: controller.signal })
      .then((res) => {
        setItems(res.items);
        setTotal(res.total);
        setSource(res.source);
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [kind, search]);

  const loadMore = useCallback(() => {
    setLoadingMore(true);
    fetchCatalog({ kind, search, offset: items.length, signal: controllerRef.current.signal })
      .then((res) => {
        setItems((prev) => {
          const seen = new Set(prev.map((i) => i.id));
          return [...prev, ...res.items.filter((i) => !seen.has(i.id))];
        });
        setTotal(res.total);
      })
      .catch(() => {})
      .finally(() => setLoadingMore(false));
  }, [kind, search, items.length]);

  return { items, total, loading, loadingMore, source, hasMore: items.length < total, loadMore };
}
