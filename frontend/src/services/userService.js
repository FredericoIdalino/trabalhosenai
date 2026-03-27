import api from './api';

export const userService = {
  list: async () => {
    const { data } = await api.get('/users');
    return data;
  },

  getOne: async (id) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  create: async (payload) => {
    const { data } = await api.post('/users', payload);
    return data;
  },

  update: async (id, payload) => {
    const { data } = await api.put(`/users/${id}`, payload);
    return data;
  },

  remove: async (id) => {
    await api.delete(`/users/${id}`);
  },
};
