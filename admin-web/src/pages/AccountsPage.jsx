import { Edit, History, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Modal from '../components/Modal.jsx';
import UserModal from '../components/UserModal.jsx';
import api from '../services/api.js';

const roles = [
  { label: 'Student Accounts', value: 'student' },
  { label: 'Admin Accounts', value: 'admin' }
];

const formatDate = (value) =>
  value ? new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : '-';

export default function AccountsPage() {
  const [role, setRole] = useState('student');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyRows, setHistoryRows] = useState([]);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    const { data } = await api.get('/users', { params: { role } });
    setUsers(data.users);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, [role]);

  const handleSubmit = async (form) => {
    setSaving(true);
    setError('');

    try {
      if (selectedUser?._id) {
        await api.put(`/users/${selectedUser._id}`, form);
      } else {
        await api.post('/users', form);
      }

      setModalOpen(false);
      await fetchUsers();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteUser = async (user) => {
    if (!window.confirm(`Delete ${user.name}?`)) {
      return;
    }

    await api.delete(`/users/${user._id}`);
    await fetchUsers();
  };

  const openHistory = async (user) => {
    const { data } = await api.get(`/users/${user._id}/history`);
    setSelectedUser(user);
    setHistoryRows(data.queues);
    setHistoryOpen(true);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Accounts</h1>
          <p className="mt-1 text-sm text-white/50">Manage students, administrators, and request records.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedUser(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-300 px-4 py-3 text-sm font-bold text-coal transition hover:bg-emerald-200"
        >
          <Plus className="h-4 w-4" />
          Create Account
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {roles.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setRole(item.value)}
            className={`rounded-md px-4 py-2 text-sm font-bold transition ${
              role === item.value ? 'bg-white text-coal' : 'border border-white/10 text-white/65 hover:bg-white/10 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && <div className="rounded-md border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">{error}</div>}

      {loading ? (
        <div className="glass flex min-h-64 items-center justify-center rounded-lg">
          <LoadingSpinner label="Loading accounts" />
        </div>
      ) : users.length ? (
        <div className="glass overflow-hidden rounded-lg">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="min-w-full divide-y divide-white/10">
              <thead className="bg-white/5">
                <tr>
                  {['Name', 'Email', 'Student Number', 'Role', role === 'student' ? 'Requests' : 'Processed', 'Actions'].map((heading) => (
                    <th key={heading} className="px-4 py-3 text-left text-xs font-bold uppercase text-white/45">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-white/[0.03]">
                    <td className="px-4 py-4 text-sm font-semibold text-white">{user.name}</td>
                    <td className="px-4 py-4 text-sm text-white/62">{user.email}</td>
                    <td className="px-4 py-4 text-sm text-white/62">{user.studentNumber || '-'}</td>
                    <td className="px-4 py-4 text-sm capitalize text-white/62">{user.role}</td>
                    <td className="px-4 py-4 text-sm text-white/62">{role === 'student' ? user.requestCount : user.processedCount || 0}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openHistory(user)}
                          className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-xs font-semibold text-white/70 hover:bg-white/10"
                        >
                          <History className="h-4 w-4" />
                          History
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedUser(user);
                            setModalOpen(true);
                          }}
                          className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-xs font-semibold text-white/70 hover:bg-white/10"
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteUser(user)}
                          className="inline-flex items-center gap-2 rounded-md border border-rose-300/20 px-3 py-2 text-xs font-semibold text-rose-100 hover:bg-rose-300/12"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState title="No accounts" message="Accounts matching this role will appear here." />
      )}

      <UserModal
        open={modalOpen}
        user={selectedUser}
        defaultRole={role}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        saving={saving}
      />

      <Modal open={historyOpen} onClose={() => setHistoryOpen(false)} title={`${selectedUser?.name || 'Account'} History`}>
        {historyRows.length ? (
          <div className="space-y-3">
            {historyRows.map((queue) => (
              <div key={queue._id} className="rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-lg font-extrabold text-white">{queue.queueNumber}</p>
                  <span className="text-sm capitalize text-white/55">{queue.status}</span>
                </div>
                <p className="mt-1 text-sm text-white/60">
                  {queue.serviceCode} · {queue.serviceName}
                </p>
                <p className="mt-1 text-xs text-white/40">{formatDate(queue.createdAt)}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="No request history" message="This account has no queue requests yet." />
        )}
      </Modal>
    </div>
  );
}

