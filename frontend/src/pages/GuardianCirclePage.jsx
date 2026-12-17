import { useState } from 'react';
import { Bell, CheckCircle2, Lock, Plus, Trash2, UserPlus, Users } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import PreviewBanner from '../components/ui/PreviewBanner';
import { useApp } from '../context/useApp';

export default function GuardianCirclePage() {
  const {
    guardians,
    setGuardians,
    addGuardian,
    removeGuardian,
    consentSettings,
    updateConsent,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    relation: '',
    phone: '',
    email: '',
    priority: 1,
    locationAccess: true,
  });
  const [errors, setErrors] = useState({});

  const toggleLocationAccess = (id) => {
    setGuardians((prev) =>
      prev.map((g) => (g.id === id ? { ...g, locationAccess: !g.locationAccess } : g))
    );
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Contact name is required.';
    if (!form.relation.trim()) errs.relation = 'Relationship is required.';
    if (!/^[+\d\s-]{8,16}$/.test(form.phone.trim())) errs.phone = 'Enter a valid phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Enter a valid email or leave blank.';
    }

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    addGuardian({
      ...form,
      name: form.name.trim(),
      relation: form.relation.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      priority: Number(form.priority),
    });
    setForm({ name: '', relation: '', phone: '', email: '', priority: 1, locationAccess: true });
    setModalOpen(false);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-[#f6f1fc] px-3.5 py-1 text-xs font-semibold text-[#662e82]">
              <Users className="h-3.5 w-3.5" />
              Trusted Contact Network
            </span>
            <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">Guardian Circle</h1>
            <p className="mt-1 text-sm text-[#5c436b]">
              Stay connected with people you trust—with explicit consent sharing and escalation tiers.
            </p>
          </div>

          <Button variant="purple" icon={UserPlus} onClick={() => setModalOpen(true)}>
            Add Trusted Contact
          </Button>
        </div>

        <PreviewBanner text="Contacts added or edited here update your current session; backend persistence connects via /api/contacts." />

        <div className="grid gap-6 lg:grid-cols-12">
          <Card tone="lavender" className="lg:col-span-5">
            <CardHeader
              title="Location Sharing Consent"
              subtitle="Control exactly how guardians view your location"
            />
            <div className="space-y-4">
              <label className="flex items-center justify-between rounded-2xl border border-[#e3d3f4] bg-white/90 p-3.5 cursor-pointer hover:bg-white">
                <div className="flex items-center gap-3">
                  <Lock className="h-4 w-4 text-[#662e82]" />
                  <div>
                    <p className="text-sm font-semibold text-[#2a1735]">Active Location Sharing</p>
                    <p className="text-xs text-[#6d527d]">Only enabled when you explicitly turn this on.</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={consentSettings.locationSharingEnabled}
                  onChange={(e) => updateConsent({ locationSharingEnabled: e.target.checked })}
                  className="h-4 w-4 rounded border-[#decff0] text-[#662e82]"
                />
              </label>

              <div>
                <label htmlFor="expire-select" className="block text-xs font-semibold text-[#361647]">
                  Auto-Expire Location Session After
                </label>
                <select
                  id="expire-select"
                  value={consentSettings.autoExpireMinutes}
                  onChange={(e) => updateConsent({ autoExpireMinutes: Number(e.target.value) })}
                  className="mt-1.5 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2.5 text-sm focus:border-[#662e82] focus:outline-none"
                >
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={60}>1 hour</option>
                  <option value={120}>2 hours</option>
                </select>
              </div>

              <div className="rounded-2xl border border-[#f4d4c3] bg-[#fef0e8] p-4 text-xs text-[#5c3024]">
                <p className="font-semibold">Escalation Flow</p>
                <p className="mt-1 leading-relaxed">
                  Priority 1 contacts receive immediate notifications. Unacknowledged alerts escalate to Priority 2 and 3
                  automatically.
                </p>
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-7">
            <CardHeader
              title={`Trusted Contacts (${guardians.length})`}
              subtitle="Toggle individual location permissions or remove contacts"
            />
            <div className="space-y-3">
              {guardians.map((g) => (
                <div
                  key={g.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#eadff5] bg-[#fdf9f6] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#662e82] to-[#c47488] text-xs font-bold text-white">
                      P{g.priority}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-[#2a1735]">{g.name}</p>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#6d527d] border border-[#eadff5]">
                          {g.relation}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5c436b]">
                        {g.phone} {g.email ? `• ${g.email}` : ''}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6d527d]">
                        <Bell className="h-3 w-3 text-[#c47488]" />
                        {g.lastAckStatus}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => toggleLocationAccess(g.id)}
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        g.locationAccess
                          ? 'border-[#d8c4f0] bg-[#f6f1fc] text-[#662e82]'
                          : 'border-[#eadff5] bg-white text-[#6d527d]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{g.locationAccess ? 'Location On' : 'Alert Only'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => removeGuardian(g.id)}
                      aria-label={`Remove ${g.name}`}
                      className="rounded-full border border-[#eadff5] bg-white p-2 text-[#8d729d] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-[#b82d53] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Trusted Contact"
        subtitle="Contacts receive emergency alerts and optional consent-based location updates."
      >
        <form onSubmit={handleAddSubmit} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="grd-name" className="block text-xs font-semibold text-[#361647]">
                Full Name
              </label>
              <input
                id="grd-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Kavita Rao"
                className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-[#b82d53]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="grd-rel" className="block text-xs font-semibold text-[#361647]">
                Relationship
              </label>
              <input
                id="grd-rel"
                type="text"
                value={form.relation}
                onChange={(e) => setForm((p) => ({ ...p, relation: e.target.value }))}
                placeholder="Sister / Friend / Warden"
                className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
              />
              {errors.relation && <p className="mt-1 text-xs text-[#b82d53]">{errors.relation}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="grd-phone" className="block text-xs font-semibold text-[#361647]">
                Phone Number
              </label>
              <input
                id="grd-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+91 98111 22334"
                className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-[#b82d53]">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="grd-priority" className="block text-xs font-semibold text-[#361647]">
                Escalation Tier
              </label>
              <select
                id="grd-priority"
                value={form.priority}
                onChange={(e) => setForm((p) => ({ ...p, priority: Number(e.target.value) }))}
                className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
              >
                <option value={1}>Priority 1 (Immediate)</option>
                <option value={2}>Priority 2 (Secondary)</option>
                <option value={3}>Priority 3 (Escalation)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="grd-email" className="block text-xs font-semibold text-[#361647]">
              Email (Optional)
            </label>
            <input
              id="grd-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="contact@example.com"
              className="mt-1 w-full rounded-2xl border border-[#decff0] bg-white px-3.5 py-2 text-sm focus:border-[#662e82] focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-[#b82d53]">{errors.email}</p>}
          </div>

          <label className="flex items-center gap-2 text-xs text-[#4a2f59] cursor-pointer">
            <input
              type="checkbox"
              checked={form.locationAccess}
              onChange={(e) => setForm((p) => ({ ...p, locationAccess: e.target.checked }))}
              className="rounded border-[#decff0] text-[#662e82]"
            />
            <span>Permit live coordinates when my location consent is active</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="purple" icon={Plus}>
              Save Contact
            </Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}
