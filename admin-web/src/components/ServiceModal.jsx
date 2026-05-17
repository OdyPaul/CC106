import { useEffect, useState } from 'react';
import Modal from './Modal.jsx';

const emptyForm = {
  code: '',
  name: '',
  description: '',
  isActive: true
};

export default function ServiceModal({ open, service, onClose, onSubmit, saving }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(service || emptyForm);
  }, [service, open]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <Modal open={open} onClose={onClose} title={service?._id ? 'Edit Service' : 'Create Service'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-white/70">Code</span>
            <input
              required
              value={form.code}
              onChange={(event) => updateField('code', event.target.value.toUpperCase())}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-emerald-300"
              placeholder="TOR"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-white/70">Full Name</span>
            <input
              required
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-emerald-300"
              placeholder="Transcript of Records"
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-white/70">Description</span>
          <textarea
            value={form.description}
            onChange={(event) => updateField('description', event.target.value)}
            rows="4"
            className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-emerald-300"
          />
        </label>

        <label className="flex items-center gap-3 text-sm font-semibold text-white/70">
          <input
            type="checkbox"
            checked={Boolean(form.isActive)}
            onChange={(event) => updateField('isActive', event.target.checked)}
            className="h-4 w-4 accent-emerald-300"
          />
          Active service
        </label>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="rounded-md px-4 py-2 text-sm font-semibold text-white/60 hover:bg-white/10">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-emerald-300 px-4 py-2 text-sm font-bold text-coal transition hover:bg-emerald-200 disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Service'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

