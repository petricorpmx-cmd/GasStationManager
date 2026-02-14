import { get, post, put, del } from './client';

export const api = {
  unidades: {
    getAll: () => get('/api/unidades'),
    create: (data) => post('/api/unidades', data),
    update: (id, data) => put(`/api/unidades/${id}`, data),
  },
  usuarios: {
    getAll: () => get('/api/usuarios'),
    create: (data) => post('/api/usuarios', data),
    update: (id, data) => put(`/api/usuarios/${id}`, data),
  },
  cotos: {
    getAll: () => get('/api/cotos'),
    create: (data) => post('/api/cotos', data),
    update: (id, data) => put(`/api/cotos/${id}`, data),
  },
  consumos: {
    getAll: () => get('/api/consumos'),
    create: (data) => post('/api/consumos', data),
    update: (id, data) => put(`/api/consumos/${id}`, data),
    delete: (id) => del(`/api/consumos/${id}`),
  },
};
