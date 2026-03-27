import api from './api';

export const productService = {
  listByCliente: async (clienteId) => {
    const { data } = await api.get('/products', { params: { clienteId } });
    return data;
  },

  create: async (payload) => {
    const { data } = await api.post('/products', payload);
    return data;
  },

  update: async (id, payload) => {
    const { data } = await api.put(`/products/${id}`, payload);
    return data;
  },

  remove: async (id) => {
    await api.delete(`/products/${id}`);
  },
};
