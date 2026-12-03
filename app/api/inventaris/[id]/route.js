import { NextResponse } from 'next/server';
import { getSemuaInventaris, setSemuaInventaris, KONDISI_VALID } from '@/lib/inventarisStore';

function tidakDitemukan(id) {
  return NextResponse.json({ pesan: `Barang dengan ID ${id} tidak ditemukan.` }, { status: 404 });
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const item = getSemuaInventaris().find((i) => i.id === Number(id));
  if (!item) return tidakDitemukan(id);
  return NextResponse.json({ data: item }, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const item = getSemuaInventaris().find((i) => i.id === Number(id));
  if (!item) return tidakDitemukan(id);

  try {
    const body = await request.json();

    if (body.jumlah !== undefined && (!Number.isInteger(body.jumlah) || body.jumlah < 0)) {
      return NextResponse.json({ pesan: 'Jumlah harus bilangan bulat 0 atau lebih.' }, { status: 400 });
    }
    if (body.kondisi !== undefined && !KONDISI_VALID.includes(body.kondisi)) {
      return NextResponse.json(
        { pesan: `Kondisi harus salah satu dari: ${KONDISI_VALID.join(', ')}.` },
        { status: 400 }
      );
    }
    if (body.lokasi !== undefined && (typeof body.lokasi !== 'string' || !body.lokasi.trim())) {
      return NextResponse.json({ pesan: 'Lokasi tidak boleh kosong.' }, { status: 400 });
    }

    if (body.jumlah !== undefined) item.jumlah = body.jumlah;
    if (body.kondisi !== undefined) item.kondisi = body.kondisi;
    if (body.lokasi !== undefined) item.lokasi = body.lokasi.trim();

    return NextResponse.json({ pesan: 'Data barang berhasil diperbarui.', data: item }, { status: 200 });
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftar = getSemuaInventaris();
  if (!daftar.some((i) => i.id === Number(id))) return tidakDitemukan(id);

  setSemuaInventaris(daftar.filter((i) => i.id !== Number(id)));
  return NextResponse.json({ pesan: `Barang dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}