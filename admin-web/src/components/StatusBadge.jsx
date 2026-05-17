const styles = {
  waiting: 'border-amber-300/30 bg-amber-300/12 text-amber-100',
  called: 'border-cyan-300/30 bg-cyan-300/12 text-cyan-100',
  serving: 'border-emerald-300/30 bg-emerald-300/12 text-emerald-100',
  completed: 'border-teal-300/30 bg-teal-300/12 text-teal-100',
  cancelled: 'border-rose-300/30 bg-rose-300/12 text-rose-100'
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${styles[status] || styles.waiting}`}>
      {status}
    </span>
  );
}

