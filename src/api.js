const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const tangani = async (res) => {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || 'Permintaan ke server gagal');
  return json;
};

export const fetchSiswa = async () => {
  const json = await tangani(await fetch(`${API_URL}/siswa`));
  return json.data;
};

export const hapusSiswa = async (id) => {
  const json = await tangani(await fetch(`${API_URL}/siswa/${id}`, { method: 'DELETE' }));
  return json.message;
};
