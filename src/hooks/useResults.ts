import { useCallback, useEffect, useState } from 'react';

export type Results = {
  color: string;
  description: string;
  image: { src: string; alt: string } | null;
  price: number;
  size: string;
  title: string;
  type: string;
  url?: string;
};

export default function useResults() {
  const [results, setResults] = useState<Results[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const buildUrl = (params?: Record<string, string | string[]>) => {
    const base = import.meta.env.VITE_API_URL ?? '';
    let url = `${base}/results`;
    if (params && Object.keys(params).length > 0) {
      const usp = new URLSearchParams();
      Object.entries(params).forEach(([k, v]) => {
        if (v == null) return;
        if (Array.isArray(v)) {
          v.forEach((val) => usp.append(k, String(val)));
        } else {
          usp.append(k, String(v));
        }
      });
      const q = usp.toString();
      if (q) url += `?${q}`;
    }
    return url;
  };

  const fetchResults = useCallback(async (params?: Record<string, string | string[]>) => {
    setLoading(true);
    setError(null);
    try {
      const url = buildUrl(params);
      const res = await fetch(url);
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        setError(text || res.statusText || 'Failed to fetch results');
        setResults(null);
        setLoading(false);
        return;
      }
      const data = (await res.json()) as Results[];
      setResults(data);
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : String(error ?? 'An error occurred'));
      setResults(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchResults();
  }, [fetchResults]);

  return { results, loading, error, fetchResults };
}
