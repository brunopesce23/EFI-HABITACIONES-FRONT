import api from './api';

export async function getRooms(params = {}) {
  const { data } = await api.get('/rooms', { params });
  return data; // { status, data: [...] }
}

export async function createRoom(payload) {
  const { data } = await api.post('/rooms', payload);
  return data;
}
