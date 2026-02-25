import { useState, useCallback } from 'react';
import api from '@/services/api';

export function useApi<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const get = useCallback(async (url: string, params?: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<T>(url, { params });
      setData(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const post = useCallback(async (url: string, body?: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post<T>(url, body);
      setData(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, get, post, setData };
}
