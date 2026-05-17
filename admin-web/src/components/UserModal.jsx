import { useEffect, useState } from 'react';
import Modal from './Modal.jsx';

const emptyForm = {
  name: '',
  email: '',
  password: '',
  role: 'student',
  studentNumber: ''
};

export default function UserModal({ open, user, defaultRole, onClose, onSubmit, saving }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(user ? { ...emptyForm, ...user, password: '' } : { ...emptyForm, role: defaultRole });
  }, [user, defaultRole, open]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = { ...form };

    if (user?._id && !payload.password) {
      delete payload.password;
    }

    if (payload.role === 'admin') {
      payload.studentNumber = '';
    }

    onSubmit(payload);
  };

  return (
    <Modal open={open} onClose={onClose} title={user?._id ? 'Edit Account' : 'Create Account'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-white/70">Name</span>
            <input
              required
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-emerald-300"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-white/70">Email</span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-emerald-300"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-white/70">Password</span>
            <input
              required={!user?._id}
              type="password"
              value={form.password}
              onChange={(event) => updateField('password', event.target.value)}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-emerald-300"
              placeholder={user?._id ? 'Leave blank to keep current password' : ''}
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-white/70">Role</span>
            <select
              value={form.role}
              onChange={(event) => updateField('role', event.target.value)}
              className="w-full rounded-md border border-white/10 bg-panel px-3 py-3 text-white outline-none focus:border-emerald-300"
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        </div>

        {form.role === 'student' && (
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-white/70">Student Number</span>
            <input
              required
              value={form.studentNumber || ''}
              onChange={(event) => updateField('studentNumber', event.target.value)}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-emerald-300"
            />
          </label>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="rounded-md px-4 py-2 text-sm font-semibold text-white/60 hover:bg-white/10">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-emerald-300 px-4 py-2 text-sm font-bold text-coal transition hover:bg-emerald-200 disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Account'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

