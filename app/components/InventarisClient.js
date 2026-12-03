'use client';

import { useEffect, useState } from 'react';

const KONDISI_LIST = ['Semua', 'Baik', 'Perlu Servis', 'Rusak'];
const WARNA_KONDISI = {
  Baik: 'bg-green-100 text-green-800',
  'Perlu Servis': 'bg-amber-100 text-amber-800',
  Rusak: 'bg-red-100 text-red-800',
};

export default function InventarisClient() {
  const [daftar, setDaftar] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKondisi, setFilterKondisi] = useState('Semua');
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Struktur');
  const [jumlah, setJumlah] = useState('');
  const [lokasi, setLokasi] = useState('Gudang A');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muat(kata = cari, kon = filterKondisi) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kon !== 'Semua') params.set('kondisi', kon);

      const res = await fetch(`/api/inventaris?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat data inventaris.');
      const json = await res.json();
      setDaftar(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/inventaris');
        if (!res.ok) throw new Error('Gagal memuat data inventaris.');
        const json = await res.json();
        setDaftar(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function kirimPatch(id, data) {
    setPesanError('');
    const res = await fetch(`/api/inventaris/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui data.');
      return;
    }
    muat(cari, filterKondisi);
  }

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    const res = await fetch('/api/inventaris', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, kategori, jumlah: Number(jumlah), lokasi }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan barang.');
      return;
    }
    setNama('');
    setJumlah('');
    muat(cari, filterKondisi);
  }

  async function handleHapus(id) {
    if (!window.confirm('Hapus barang ini dari inventaris?')) return;
    const res = await fetch(`/api/inventaris/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus barang.');
      return;
    }
    muat(cari, filterKondisi);
  }

  const totalUnit = daftar.reduce((acc, item) => acc + item.jumlah, 0);
  const perluTindakan = daftar.filter((i) => i.kondisi !== 'Baik').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventaris Perlengkapan Event</h1>
          <p className="text-sm text-slate-600">Dikelola lewat Route Handler /api/inventaris.</p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{daftar.length}</div>
            <div className="text-[11px] font-semibold text-slate-500">JENIS BARANG</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{totalUnit}</div>
            <div className="text-[11px] font-semibold text-slate-500">TOTAL UNIT</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{perluTindakan}</div>
            <div className="text-[11px] font-semibold text-slate-500">PERLU TINDAKAN</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleTambah} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900">Tambah Barang (POST /api/inventaris)</h2>
        <div className="grid gap-3 md:grid-cols-5">
          <input
            type="text"
            placeholder="Nama barang"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm md:col-span-2"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          >
            <option>Struktur</option>
            <option>Power</option>
            <option>Komunikasi</option>
            <option>Sound</option>
            <option>Lainnya</option>
          </select>
          <input
            type="number"
            placeholder="Jumlah"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
          <select
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          >
            <option>Gudang A</option>
            <option>Gudang B</option>
            <option>Di Lokasi Event</option>
          </select>
        </div>
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
          + Simpan Barang
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama barang..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            onClick={() => muat(cari, filterKondisi)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>
        <div className="flex gap-1.5">
          {KONDISI_LIST.map((kon) => (
            <button
              key={kon}
              onClick={() => {
                setFilterKondisi(kon);
                muat(cari, kon);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${
                filterKondisi === kon
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              {kon}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{pesanError}</p>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Memuat data dari /api/inventaris...</p>
      ) : daftar.length === 0 ? (
        <p className="text-sm text-slate-500">Tidak ada barang yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftar.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-500">
                  {item.kategori} | {item.lokasi}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${WARNA_KONDISI[item.kondisi]}`}>
                  {item.kondisi}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900">{item.nama}</h3>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => kirimPatch(item.id, { jumlah: Math.max(0, item.jumlah - 1) })}
                  className="h-8 w-8 rounded-lg border border-slate-300 text-sm font-bold"
                >
                  -
                </button>
                <span className="w-16 text-center text-sm font-semibold text-slate-800">{item.jumlah} unit</span>
                <button
                  onClick={() => kirimPatch(item.id, { jumlah: item.jumlah + 1 })}
                  className="h-8 w-8 rounded-lg border border-slate-300 text-sm font-bold"
                >
                  +
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                <select
                  value={item.kondisi}
                  onChange={(e) => kirimPatch(item.id, { kondisi: e.target.value })}
                  className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-semibold"
                >
                  <option>Baik</option>
                  <option>Perlu Servis</option>
                  <option>Rusak</option>
                </select>
                <button
                  onClick={() => handleHapus(item.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}