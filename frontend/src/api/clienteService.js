import axios from 'axios';
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4NmZjNzVhOTllZDk4NTExOWIxNDNhNyIsI m5vbWJyZSI6ImtsZWJlciIsImlhdCI6MTc1MjY5MjYwNywiZXhwIjoxNzUyNjk2MjA3fQ.eUhSrFx9 MU409gz6Nf9-NPdq8kEfYwUYU-UW6vjvYLQ";
const API = 'http://localhost:5000/api/clientes';

export const crearCliente = async (data) => {
  const res = await axios.post(API, data, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
};

export const updateCliente = async (data) => {
  const res = await axios.put(API, data, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
};

export const listaTrabajos = async (idCliente) => {
  const res = await axios.get(`${API}/getTrabajos`, {
    params: { idCliente },
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};