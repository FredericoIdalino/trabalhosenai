import { useState, useEffect, useCallback } from 'react';
import { userService } from '../services/userService';

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await userService.list();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (payload) => { await userService.create(payload); await load(); };
  const update = async (id, payload) => { await userService.update(id, payload); await load(); };
  const remove = async (id) => { await userService.remove(id); await load(); };

  return { users, loading, create, update, remove, reload: load };
}
