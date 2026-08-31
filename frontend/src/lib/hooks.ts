import { useState, useEffect } from 'react';
import { productsApi } from './api';

const PRODUCTS_DATA: any[] = [];
const CATEGORIES_DATA: any[] = [];

export function useProducts(params?: any) {
  const [data, setData] = useState<any[]>(PRODUCTS_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    productsApi.list(params)
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.warn('API list products failed, falling back to mock:', err);
        setData(PRODUCTS_DATA);
        setLoading(false);
        setError(err);
      });
  }, [JSON.stringify(params)]);

  return { data, loading, error };
}

export function useProduct(slug: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    productsApi.getBySlug(slug)
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.warn('API get product failed, falling back to mock:', err);
        const mockProduct = PRODUCTS_DATA.find((p: any) => p.slug === slug);
        setData(mockProduct || null);
        setLoading(false);
        setError(err);
      });
  }, [slug]);

  return { data, loading, error };
}

export function useCategories() {
  const [data, setData] = useState<any[]>(CATEGORIES_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    productsApi.getCategories()
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.warn('API get categories failed, falling back to mock:', err);
        setData(CATEGORIES_DATA);
        setLoading(false);
        setError(err);
      });
  }, []);

  return { data, loading, error };
}
