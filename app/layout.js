import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'LogiEvent, Inventaris Perlengkapan Event',
  description: 'Tugas Terstruktur Modul 4 Praktikum Web',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
            <span className="font-bold text-slate-900">LogiEvent</span>
            <div className="flex gap-6 text-sm font-semibold text-slate-700">
              <Link href="/">Inventaris</Link>
              <Link href="/libur">Kalender Libur (API Publik)</Link>
              <Link href="/api/inventaris" target="_blank">JSON API</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-7">{children}</main>
      </body>
    </html>
  );
}