export default function LoadingLibur() {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-slate-700 animate-pulse">
        Sedang mengambil kalender libur nasional...
      </p>
      {[1, 2, 3, 4, 5].map((n) => (
        <div key={n} className="h-10 rounded-lg bg-slate-200 animate-pulse" />
      ))}
    </div>
  );
}