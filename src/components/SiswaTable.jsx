import { useState } from 'react';

export default function SiswaTable({ siswa, onHapus }) {
  const [konfirmasiId, setKonfirmasiId] = useState(null);
  const [menghapusId, setMenghapusId] = useState(null);

  const hapus = async (id) => {
    setMenghapusId(id);
    await onHapus(id);
    setMenghapusId(null);
    setKonfirmasiId(null);
  };

  return (
    <div className="tabel-wrap">
      <table>
        <thead>
          <tr>
            <th>NIS</th>
            <th>Nama</th>
            <th>Kelas</th>
            <th>L/P</th>
            <th>Alamat</th>
            <th className="aksi">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {siswa.map((s) => (
            <tr key={s.id}>
              <td>{s.nis}</td>
              <td className="nama">{s.nama}</td>
              <td>{s.kelas}</td>
              <td>{s.jenis_kelamin}</td>
              <td>{s.alamat || '-'}</td>
              <td className="aksi">
                {konfirmasiId === s.id ? (
                  <span className="konfirmasi">
                    <span>Hapus {s.nama}?</span>
                    <button
                      className="btn btn-bahaya"
                      onClick={() => hapus(s.id)}
                      disabled={menghapusId === s.id}
                    >
                      {menghapusId === s.id ? 'Menghapus…' : 'Ya, hapus'}
                    </button>
                    <button
                      className="btn"
                      onClick={() => setKonfirmasiId(null)}
                      disabled={menghapusId === s.id}
                    >
                      Batal
                    </button>
                  </span>
                ) : (
                  <button className="btn btn-hapus" onClick={() => setKonfirmasiId(s.id)}>
                    Hapus
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
