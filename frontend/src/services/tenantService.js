import api from './api';

export const tenantService = {
  list: async () => {
    const { data } = await api.get('/tenants');
    return data;
  },
  create: async (payload) => {
    const { data } = await api.post('/tenants', payload);
    return data;
  },
  update: async (id, payload) => {
    const { data } = await api.put(`/tenants/${id}`, payload);
    return data;
  },
  remove: async (id) => {
    await api.delete(`/tenants/${id}`);
  },
};
