import { useState, useEffect, useCallback } from 'react';
import { tenantService } from '../services/tenantService';

export function useTenants() {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await tenantService.list();
      setTenants(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (payload) => { await tenantService.create(payload); await load(); };
  const update = async (id, payload) => { await tenantService.update(id, payload); await load(); };
  const remove = async (id) => { await tenantService.remove(id); await load(); };

  return { tenants, loading, create, update, remove, reload: load };
}
