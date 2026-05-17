export default function StatCard({ label, value, accent = 'emerald' }) {
  const accents = {
    emerald: 'from-emerald-300/22 to-emerald-300/5 text-emerald-100',
    cyan: 'from-cyan-300/22 to-cyan-300/5 text-cyan-100',
    amber: 'from-amber-300/22 to-amber-300/5 text-amber-100',
    rose: 'from-rose-300/22 to-rose-300/5 text-rose-100'
  };

  return (
    <div className={`glass rounded-lg bg-gradient-to-br p-5 shadow-glow ${accents[accent]}`}>
      <p className="text-sm font-medium text-white/58">{label}</p>
      <p className="mt-3 text-4xl font-extrabold tracking-normal text-white">{value}</p>
    </div>
  );
}

