export default function LoadingSpinner({ label = 'Loading' }) {
  return (
    <div className="flex items-center gap-3 text-sm text-white/70">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-emerald-300" />
      <span>{label}</span>
    </div>
  );
}

