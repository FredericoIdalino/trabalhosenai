const BASE = '/clientes';

export const getClientes = () =>
  fetch(BASE).then(r => r.json());

export const createCliente = (data) =>
  fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const updateCliente = (id, data) =>
  fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const deleteCliente = (id) =>
  fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(r => r.json());
