import api from './api';

export async function listUsers() {
  const { data } = await api.get('/usuarios');
  return data; // { status, data: [...] } o { data: [...] } según tu backend
}

export async function updateUserRole(id, rol) {
  const { data } = await api.put(`/usuarios/${id}/rol`, { rol });
  return data; // { message, data }
}
