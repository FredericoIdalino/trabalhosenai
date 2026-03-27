import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/productService';

export function useProducts(clienteId) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    if (!clienteId) return;
    setLoading(true);
    try {
      const data = await productService.listByCliente(clienteId);
      setProducts(data);
    } finally {
      setLoading(false);
    }
  }, [clienteId]);

  useEffect(() => { load(); }, [load]);

  const create = async (payload) => { await productService.create(payload); await load(); };
  const update = async (id, payload) => { await productService.update(id, payload); await load(); };
  const remove = async (id) => { await productService.remove(id); await load(); };

  return { products, loading, create, update, remove, reload: load };
}
