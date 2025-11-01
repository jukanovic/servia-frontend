import { useCallback, useEffect, useState } from 'react';

export type Label = {
  color: {
    [key: string]: string;
  };
  type: {
    [key: string]: string;
  };
  size: {
    [key: string]: string;
  };
};

export default function useLabels() {
  const [labels, setLabels] = useState<Label | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLabels = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const base = import.meta.env.VITE_API_URL ?? '';
      const res = await fetch(`${base}/labels`);
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        setError(text || res.statusText || 'Failed to fetch labels');
        setLabels(null);
        setLoading(false);
        return;
      }
      const data = (await res.json()) as Label;
      setLabels(data);
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : String(error ?? 'An error occurred'));
      setLabels(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLabels();
  }, [fetchLabels]);

  return { labels, loading, error };
}
