const TAHUN = 2027;

export default async function HalamanLibur() {
  const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${TAHUN}/ID`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data libur nasional dari API publik Nager.Date.');
  }

  const daftarLibur = await res.json();

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kalender Libur Nasional {TAHUN}</h1>
        <p className="text-sm text-slate-600">
          Data diambil di Server Component dari API publik Nager.Date. Gunakan untuk memilih tanggal event
          agar tidak bentrok dengan libur panjang.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-600">
            <tr>
              <th className="px-4 py-2">Tanggal</th>
              <th className="px-4 py-2">Nama Lokal</th>
              <th className="px-4 py-2">Nama Internasional</th>
            </tr>
          </thead>
          <tbody>
            {daftarLibur.map((h) => (
              <tr key={`${h.date}-${h.name}`} className="border-t border-slate-100">
                <td className="px-4 py-2 font-semibold text-slate-800">
                  {new Date(h.date).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </td>
                <td className="px-4 py-2 text-slate-700">{h.localName}</td>
                <td className="px-4 py-2 text-slate-500">{h.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}