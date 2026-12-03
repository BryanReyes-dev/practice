import { useState, useEffect } from "react";

const safeFetch = async <T,>(
  url: string,
  signal?: AbortSignal
): Promise<[T | null, string | null]> => {
  try {
    const res = await fetch(url, { signal });
    if (!res.ok) {
      return [null, `HTTP error! Status: ${res.status}`];
    }
    const data: T = await res.json();
    return [data, null];
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      return [null, null];
    }
    const message = err instanceof Error ? err.message : "Something went wrong.";
    return [null, message];
  }
};

export const useFetch = <T,>(url: string | null) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const execute = async () => {
      setLoading(true);
      setError(null);

      const [result, fetchError] = await safeFetch<T>(url, controller.signal);

      if (controller.signal.aborted) return;
      setLoading(false);

      if (fetchError) {
        setError(fetchError);
        setData(null);
        return;
      }

      setData(result);
    };

    execute();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
};