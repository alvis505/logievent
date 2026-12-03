import { NextResponse } from 'next/server';
import { getSemuaInventaris, KONDISI_VALID } from '@/lib/inventarisStore';

// GET /api/inventaris, ?cari=barikade, ?kondisi=Rusak
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kondisi = (searchParams.get('kondisi') || '').trim();

  let hasil = getSemuaInventaris();

  if (kataKunci) {
    hasil = hasil.filter((item) => item.nama.toLowerCase().includes(kataKunci));
  }
  if (kondisi && kondisi !== 'Semua') {
    hasil = hasil.filter((item) => item.kondisi.toLowerCase() === kondisi.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/inventaris
export async function POST(request) {
  try {
    const body = await request.json();
    const nama = (body.nama || '').trim();
    const kategori = (body.kategori || 'Lainnya').trim();
    const lokasi = (body.lokasi || 'Gudang A').trim();
    const kondisi = body.kondisi || 'Baik';
    const jumlah = Number(body.jumlah);

    if (!nama || !Number.isInteger(jumlah) || jumlah <= 0) {
      return NextResponse.json(
        { pesan: 'Nama barang wajib diisi dan jumlah harus bilangan bulat lebih dari 0.' },
        { status: 400 }
      );
    }
    if (!KONDISI_VALID.includes(kondisi)) {
      return NextResponse.json(
        { pesan: `Kondisi harus salah satu dari: ${KONDISI_VALID.join(', ')}.` },
        { status: 400 }
      );
    }

    const daftar = getSemuaInventaris();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((i) => i.id)) + 1 : 1;
    const itemBaru = { id: idBaru, nama, kategori, jumlah, kondisi, lokasi };
    daftar.push(itemBaru);

    return NextResponse.json(
      { pesan: 'Barang berhasil ditambahkan.', data: itemBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}