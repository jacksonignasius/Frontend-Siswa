import { useEffect, useState } from 'react';
import { fetchSiswa, hapusSiswa } from './api';
import SiswaTable from './components/SiswaTable';

export default function App() {
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const muatData = async () => {
    setLoading(true);
    setError('');
    try {
      setSiswa(await fetchSiswa());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    muatData();
  }, []);

  const handleHapus = async (id) => {
    setInfo('');
    try {
      const pesan = await hapusSiswa(id);
      setSiswa((prev) => prev.filter((s) => s.id !== id));
      setInfo(pesan);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="halaman">
      <header className="kepala">
        <h1>Data Siswa</h1>
        <p>{loading ? 'Memuat…' : `${siswa.length} siswa terdaftar`}</p>
      </header>

      {info && <p className="pesan pesan-ok" role="status">{info}</p>}
      {error && (
        <p className="pesan pesan-error" role="alert">
          {error} <button className="btn" onClick={muatData}>Coba lagi</button>
        </p>
      )}

      {loading && <p className="kosong">Memuat data siswa…</p>}
      {!loading && !error && siswa.length === 0 && (
        <p className="kosong">Belum ada data siswa. Tambahkan lewat API: POST /api/siswa.</p>
      )}
      {!loading && siswa.length > 0 && <SiswaTable siswa={siswa} onHapus={handleHapus} />}
    </main>
  );
}
