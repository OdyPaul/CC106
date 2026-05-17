import { Edit, Plus, Power, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ServiceModal from '../components/ServiceModal.jsx';
import api from '../services/api.js';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [error, setError] = useState('');

  const fetchServices = async () => {
    setLoading(true);
    const { data } = await api.get('/services/admin/all');
    setServices(data.services);
    setLoading(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreate = () => {
    setSelectedService(null);
    setModalOpen(true);
  };

  const handleSubmit = async (form) => {
    setSaving(true);
    setError('');

    try {
      if (selectedService?._id) {
        await api.put(`/services/${selectedService._id}`, form);
      } else {
        await api.post('/services', form);
      }

      setModalOpen(false);
      await fetchServices();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleService = async (service) => {
    await api.put(`/services/${service._id}`, { isActive: !service.isActive });
    await fetchServices();
  };

  const deleteService = async (service) => {
    if (!window.confirm(`Delete ${service.code}?`)) {
      return;
    }

    await api.delete(`/services/${service._id}`);
    await fetchServices();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Services</h1>
          <p className="mt-1 text-sm text-white/50">Manage registrar request categories and availability.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-300 px-4 py-3 text-sm font-bold text-coal transition hover:bg-emerald-200"
        >
          <Plus className="h-4 w-4" />
          Create Service
        </button>
      </div>

      {error && <div className="rounded-md border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">{error}</div>}

      {loading ? (
        <div className="glass flex min-h-64 items-center justify-center rounded-lg">
          <LoadingSpinner label="Loading services" />
        </div>
      ) : services.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {services.map((service) => (
            <article key={service._id} className="glass rounded-lg p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-extrabold text-white">{service.code}</h2>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                        service.isActive
                          ? 'border-emerald-300/30 bg-emerald-300/12 text-emerald-100'
                          : 'border-white/10 bg-white/5 text-white/45'
                      }`}
                    >
                      {service.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                  <p className="mt-2 font-semibold text-white/84">{service.name}</p>
                  <p className="mt-2 text-sm leading-6 text-white/50">{service.description || 'No description provided.'}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(service);
                    setModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => toggleService(service)}
                  className="inline-flex items-center gap-2 rounded-md border border-amber-300/20 px-3 py-2 text-sm font-semibold text-amber-100 hover:bg-amber-300/12"
                >
                  <Power className="h-4 w-4" />
                  {service.isActive ? 'Disable' : 'Enable'}
                </button>
                <button
                  type="button"
                  onClick={() => deleteService(service)}
                  className="inline-flex items-center gap-2 rounded-md border border-rose-300/20 px-3 py-2 text-sm font-semibold text-rose-100 hover:bg-rose-300/12"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No services" message="Create the first registrar service to start receiving queue requests." />
      )}

      <ServiceModal open={modalOpen} service={selectedService} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} saving={saving} />
    </div>
  );
}

