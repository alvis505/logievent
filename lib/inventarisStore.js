export const KONDISI_VALID = ['Baik', 'Perlu Servis', 'Rusak'];

const dataAwal = [
  { id: 1, nama: 'Barikade Besi', kategori: 'Struktur', jumlah: 60, kondisi: 'Baik', lokasi: 'Gudang A' },
  { id: 2, nama: 'Genset 5000W', kategori: 'Power', jumlah: 2, kondisi: 'Perlu Servis', lokasi: 'Gudang B' },
  { id: 3, nama: 'Handy Talkie', kategori: 'Komunikasi', jumlah: 20, kondisi: 'Baik', lokasi: 'Gudang A' },
  { id: 4, nama: 'Tenda 3x3', kategori: 'Struktur', jumlah: 10, kondisi: 'Rusak', lokasi: 'Gudang B' },
];

if (!globalThis.inventarisStore) {
  globalThis.inventarisStore = dataAwal.map((item) => ({ ...item }));
}

export function getSemuaInventaris() {
  return globalThis.inventarisStore;
}

export function setSemuaInventaris(daftarBaru) {
  globalThis.inventarisStore = daftarBaru;
}